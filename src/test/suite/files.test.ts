import { before, beforeEach, describe, after, afterEach } from "mocha";
import * as assert from 'assert';
import * as fs from 'fs';
import * as os from 'os';
import { workspace, Uri, Selection, extensions, commands, window } from 'vscode';
import { copyFilePath, copyFileName, copyFileNameWithoutExtension } from '../../modules/files';
import * as path from 'path';
import { sleep, readClipboard, closeTextEditor, openDocument, getActiveTextEditor } from './testHelpers';

suite("Files", () => {
    const testFilePath = path.join(__dirname, "../../../src/test/assets/test.txt");
    before(async () => {
        console.log("Starting Files tests");
    });

    test("Extension activates and registers its commands", async () => {
        const extension = extensions.getExtension('carlocardella.vscode-filesystemtoolbox');
        assert.ok(extension, 'Extension is installed in the test host');
        await extension.activate();
        assert.strictEqual(extension.isActive, true);

        const registeredCommands = await commands.getCommands(true);
        const contributedCommands = extension.packageJSON.contributes.commands as { command: string }[];
        contributedCommands.forEach(({ command }) => {
            assert.ok(registeredCommands.includes(command), `${command} is registered`);
        });
    });

    describe("No workspace", () => {
        before(async () => {
            const testFilePath = path.join(__dirname, "../../../src/test/assets/test.txt");
            await openDocument(testFilePath);
            await sleep(500);
        });
        after(async () => {
            await sleep(500);
            await closeTextEditor(true);
        });
        afterEach(async () => {
            const editor = await getActiveTextEditor();
            let selections: Selection[] = [];
            editor!.selections = selections;
        });

        const testFileName = [
            { f: copyFileName, description: "Copy file name", copyLineNumber: false, useRanges: false, expected: "test.txt" },
            { f: copyFileName, description: "Copy file name with line number", copyLineNumber: true, useRanges: false, expected: 'test.txt:2' },
            { f: copyFileName, description: "Copy file name with line ranges", copyLineNumber: true, useRanges: true, expected: 'test.txt:2~3;5' },
            { f: copyFilePath, description: "Copy file path", copyLineNumber: false, useRanges: false, expected: testFilePath },
            { f: copyFilePath, description: "Copy file path with line number", copyLineNumber: true, useRanges: false, expected: `${testFilePath}:2` },
            { f: copyFilePath, description: "Copy file path with line ranges", copyLineNumber: true, useRanges: true, expected: `${testFilePath}:2~3;5` }
        ];

        testFileName.forEach(t => {
            test(`${t.description}`, async () => {
                let selections: Selection[] = [];
                const editor = await getActiveTextEditor();
                editor!.selections = selections;

                if (t.copyLineNumber) {
                    if (t.useRanges) {
                        selections.push(new Selection(1, 0, 2, 6));
                        selections.push(new Selection(4, 0, 4, 5));
                    }
                    else {
                        selections.push(new Selection(1, 0, 1, 0));
                    }
                    editor!.selections = selections;
                };
                await t.f(t.copyLineNumber!);

                let clipContent = await readClipboard();

                assert.deepStrictEqual(clipContent, t.expected);
            });
        });

        test("Copy file name without extension", async () => {
            await copyFileNameWithoutExtension();
            let clipContent = await readClipboard();
            assert.deepStrictEqual(clipContent, "test");
        });
    });

    describe("Context menu of a file which is not active", () => {
        const { showInformationMessage, showInputBox, showOpenDialog } = window;
        const clickedFile = path.join("sub", "clicked.txt");
        const newFile = path.join("sub", "new.txt");
        let folder: string;
        let clickedUri: Uri;

        before(async () => {
            await workspace.getConfiguration("files").update("enableTrash", false, true);
        });
        beforeEach(async () => {
            folder = fs.mkdtempSync(path.join(os.tmpdir(), "fst-"));
            fs.mkdirSync(path.join(folder, "sub"));
            fs.mkdirSync(path.join(folder, "target"));
            fs.writeFileSync(path.join(folder, "active.txt"), "active");
            fs.writeFileSync(path.join(folder, clickedFile), "clicked");
            clickedUri = Uri.file(path.join(folder, clickedFile));

            await openDocument(path.join(folder, "active.txt"));
            await sleep(500);

            Object.assign(window, {
                showInformationMessage: async (message: string, options: object, item: string) => item,
                showInputBox: async (options: { value: string }) => path.join(path.dirname(options.value + "."), "new.txt"),
                showOpenDialog: async () => [Uri.file(path.join(folder, "target"))],
            });
        });
        afterEach(async () => {
            Object.assign(window, { showInformationMessage, showInputBox, showOpenDialog });
            await closeTextEditor(true);
            await sleep(500);
            fs.rmSync(folder, { recursive: true });
        });

        const testFileCommands = [
            { command: "DeleteFile", expected: ["active.txt"] },
            { command: "MoveFile", expected: ["active.txt", path.join("target", "clicked.txt")] },
            { command: "RenameFile", expected: ["active.txt", newFile] },
            { command: "DuplicateFile", expected: ["active.txt", clickedFile, newFile] },
            { command: "NewFileRelativeToCurrentFile", expected: ["active.txt", clickedFile, newFile] },
        ];

        testFileCommands.forEach(t => {
            test(`${t.command}`, async () => {
                await commands.executeCommand(`vscode-FileSystemToolbox.${t.command}`, clickedUri);
                await sleep(500);

                const files = fs.readdirSync(folder, { encoding: "utf8", recursive: true }).filter(f => f.endsWith(".txt"));
                assert.deepStrictEqual(files.sort(), t.expected);
            });
        });

        test("CopyRelativeFilePath", async () => {
            await commands.executeCommand("vscode-FileSystemToolbox.CopyRelativeFilePath", clickedUri);
            await sleep(500);
            assert.deepStrictEqual(await readClipboard(), clickedUri.fsPath);
        });

        test("CopyFolderPath", async () => {
            await commands.executeCommand("vscode-FileSystemToolbox.CopyFolderPath", clickedUri);
            await sleep(500);
            assert.deepStrictEqual(await readClipboard(), path.dirname(clickedUri.fsPath));
        });

        test("Menu bar without a file", async () => {
            await commands.executeCommand("vscode-FileSystemToolbox.CopyFolderPath", { from: "menu" });
            await sleep(500);
            assert.deepStrictEqual(await readClipboard(), Uri.file(folder).fsPath);
        });

        test("Tab without a file", async () => {
            await commands.executeCommand("vscode-FileSystemToolbox.DeleteFile", { groupId: 0, editorIndex: 0 });
            await sleep(500);
            assert.ok(fs.existsSync(path.join(folder, "active.txt")));
        });
    });

    describe.skip("Workspace", () => {
        test("Copy file name in workspace", async () => {
            workspace.updateWorkspaceFolders(0, null, { uri: Uri.file(__dirname) });
            // await sleep(500);


            console.log(workspace.workspaceFolders);
        });
    });
});
