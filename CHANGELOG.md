# Change Log

All notable changes to the "vscode-FileSystemToolbox" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [Unreleased]

### Fixed

* [#13](https://github.com/carlocardella/vscode-FileSystemToolbox/issues/13)
  * The commands to delete, move, rename or duplicate a file, to create one and to copy a path use the file that was clicked in the tab or explorer context menu, not the active one
  * `Move file` is no longer offered for folders in the explorer

## [1.5.3] - 2026-11-02

### Fixed

* Aligned VS Code API type definitions with the declared minimum VS Code version so Marketplace packaging succeeds
* Preserved the move-file dialog title while compiling against the minimum VS Code API types

## [1.5.2] - 2026-11-02

### Changed

* Updated npm dependencies to current compatible releases and removed obsolete `fs` and glob typings packages
* Migrated to ESLint flat configuration and Node.js 24 in the publishing workflow
* Added `npm test`, selectable VS Code test hosts, and extension activation smoke coverage
* Applied available dependency security fixes; development-tool glob/minimatch advisories still await upstream fixes

See the [list of open enhancements on GitHub](https://github.com/carlocardella/vscode-FileSystemToolbox/issues?q=is%3Aissue+is%3Aopen+sort%3Aupdated-desc+label%3Aenhancement)

## Log

## [1.5.1] - 2026-09-13

### Changed

* Updated Node modules to resolve known vulnerabilities
* Migrated extension integration tests to `@vscode/test-electron`

### Fixed

* Updated integration tests for current Mocha and glob APIs and reliable asynchronous clipboard assertions

## [1.5.0] - 2023-11-06

### Changed

* Updated Node modules

## [1.4.0] - 2023-04-18

### Added

* `Rename file...` command: rename the current file even if you do not have a workspace or folder open

### Changed

* Updated Node modules

## [1.3.2] - 2022-11-07

### Fixed

* [#4](https://github.com/carlocardella/vscode-FileSystemToolbox/issues/4)
  * Path autocompletion respects the path separator typed by the user to start the autocompletion sequence

## [1.3.1] - 2022-10-22

### Changed

* Updates Node dependencies

## [1.3.0] - 2022-05-14

### Added

* Added `Move file` command to move the file in the active editor to a new location

### Changed

* The `Remove file` command has been renamed to `Delete file` to avoid confusion with `Move file`
* Consolidated some context menu commands under a new menu group `Edit`

## [1.2.2] - 2022-02-19

### Fixed

* Make `Open workspace file` more robust, trim spaces at the beginning or end of the passed path

## [1.2.1] - 2022-02-10

### Fixed

* Fixed `Copy selection with metadata` to properly copy path and metadata above the selection

### Added

* Added setting `FileSystemToolbox.MetadataSeparatePathWithEmptyLine` to separate the metadata path with an empty line; default is `true`

## [1.2.0] - 2022-01-29

### Added

* Enabled File System Toolbox context menu in the Explorer TreeView

### Changed

* `Copy selection with metadata` now copies the relative file path by default; you can still get the full file path instead through `FileSystemToolbox.CopyMetadataPathType`

## [1.1.0] - 2022-01-17

### Added

* Add `Open workspace file`: allows the user to type/paste a relative file path to open. The path is relative to the workspace root or open folder. In a multi-root workspace, the user is prompted to choose which workspace to use as root for the relative path.

## [1.0.0] - 2021-11-11

### Changed

* Removed Preview tag
* Open file under cursor command can now open paths relative to the current document

## [0.9.0] - 2021-09-10

### Added

* Added new setting `FileSystemToolbox.PathCompleterUseSlashInJsonFile`: use forward slash as path separator for Json files regardless of the OS default (e.g. on Windows)

## [0.8.1] - 2021-08-12

### Fixed

* Path autocomplete is now presented correctly for json files

## [0.8.0] - 2021-08-12

### Changed

* Updated command labels (both in the Command Palette and context menu) and settings identifier: "fst" is now spelled out as "File System Toolbox"

### Fixed

* Various improvement around presenting path autocompletion in certain scenarios with complex lines of text

## [0.7.0] - 2021-07-31

### Added

* `Normalize path` (platform specific)
* `Expand home dir alias`: "~" and "HOME"

### Changed

* Enable path autocompletion on folder up: `..`

## [0.6.0] - 2021-07-27

### Added

* `Open file under cursor`: open the file at the current cursor position in VSCode. _Note_: this command does not support multiple cursors

## [0.5.0] - 2021-07-26

* `Path Autocomplete`, optionally expand home dir alias "~" and "HOME"
* `Path Autocomplete`, handle "." and ".." path elements

## [0.4.0] - 2021-07-24

### Changed

* `Path Autocomplete` now uses the file relative path. If the file is already seved on disk, path suggestions will start from the containing folder relative path.
* `Path Autocomplete`: improved quotes handling.

## [0.3.2] - 2021-07-16

### Added

* `Path Autocomplete` (path insellisense): enabled by default

## [0.2.0] - 2021-07-12

### Changed

* Updated context submenu commands

## [0.1.2] - 2021-06-24

### Changed

* Fixed `Duplicate File`: properly select the file name so the user can easily enter the new file name, and make sure the new file is opened in a new editor

## [0.1.1] - 2021-06-17

### Changed

* Updated context menu contributions

## [0.1.0] - 2021-06-13

### Added

* Copy text selection with file metadata (line numbers, file path, selection range)
* Enabled context menu commands: `Edit/Copy As` and editor title
* `New file relative to current file`
* `New file relative to workspace root`

### Changed

* Updated `Remove File`:
  * Prompt the user to confirm the operation
  * Move the file to Recycle Bin

## [0.0.2] - 2021-06-05

### Changed

* Fixed `win32` and `posix` conversion command names

## [0.0.1] - 2021-06-01

## Added

* Copy file name
* Copy file name without extension
* Copy file name with line number or range (e.g. `file.txt:2~8` for a selection from line 2 through 8)
  * Supports multiple selections
  * Multiple ranges are separated by `;`
* Copy full file path
* Copy full file path with line number or range (e.g. `C:\temp\file.txt:2~8` for a selection from line 2 through 8)
  * Supports multiple selections
  * Multiple ranges are separated by `;`
* Copy containing folder full path
* Copy relative file path
* Copy relative file path with line number
* Copy workspace folder path
* Convert path string to posix format
* Convert path string to win32 format
* Duplicate file
* Remove file in the active editor
