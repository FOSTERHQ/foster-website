import { useEffect, useRef, useState } from 'react';
import {
  FileCode2,
  FileSpreadsheet,
  FileText,
  Folder,
  FolderOpen,
  PenTool,
} from 'lucide-react';
import { animatePanelFade } from '../../../../animations/animationUtils';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { fileFolders, sharedFiles } from '../../productivityData';
import type { FileFolderId, FileKind } from '../../productivityData';
import './FileExplorerPreview.css';

const FILE_ICONS: Record<FileKind, typeof FileText> = {
  pdf: FileText,
  fig: PenTool,
  docx: FileSpreadsheet,
  svg: FileCode2,
};

export function FileExplorerPreview() {
  const [activeFolderId, setActiveFolderId] = useState<FileFolderId>('all');
  const [selectedFileId, setSelectedFileId] = useState<string>(
    sharedFiles[0].id,
  );

  const panelRef = useRef<HTMLDivElement>(null);
  const prevFolderRef = useRef<FileFolderId>(activeFolderId);

  const activeFolder =
    fileFolders.find((f) => f.id === activeFolderId) ?? fileFolders[0];

  const folderFiles =
    activeFolderId === 'all'
      ? sharedFiles
      : sharedFiles.filter((file) => file.folderId === activeFolderId);

  const activeFile =
    folderFiles.find((file) => file.id === selectedFileId) ??
    folderFiles[0] ??
    sharedFiles[0];

  useEffect(() => {
    if (prevFolderRef.current === activeFolderId) {
      return;
    }
    prevFolderRef.current = activeFolderId;
    const panel = panelRef.current;
    if (!panel) return;
    return animatePanelFade(panel);
  }, [activeFolderId]);

  const handleSelectFolder = (folderId: FileFolderId) => {
    setActiveFolderId(folderId);
    const nextList =
      folderId === 'all'
        ? sharedFiles
        : sharedFiles.filter((f) => f.folderId === folderId);
    if (nextList.length > 0 && !nextList.some((f) => f.id === selectedFileId)) {
      setSelectedFileId(nextList[0].id);
    }
  };

  const ActiveFileIcon = FILE_ICONS[activeFile.kind];

  return (
    <div className="prod-subblock prod-files">
      <div className="prod-subblock__header">
        <TextMotion as="p" variant="eyebrow" className="prod-subblock__eyebrow">
          File Sharing &amp; Organization
        </TextMotion>
        <TextMotion as="h3" variant="heading" className="prod-subblock__title">
          Keep important work within reach.
        </TextMotion>
        <TextMotion
          as="p"
          variant="paragraph"
          delay={0.1}
          className="prod-subblock__desc"
        >
          Group design files, brand specifications, briefs, and presentations
          directly around projects so teammates always open the latest document
          in context.
        </TextMotion>
      </div>

      <div className="prod-files__shell" data-prod-reveal>
        <aside className="prod-folders" aria-label="Workspace folders">
          <p className="prod-folders__heading">Workspace Folders</p>
          <div
            className="prod-folders__list"
            role="tablist"
            aria-label="Filter files by folder"
          >
            {fileFolders.map((folder, index) => {
              const isSelected = folder.id === activeFolderId;
              const FolderIcon = isSelected ? FolderOpen : Folder;
              return (
                <button
                  key={folder.id}
                  id={`folder-tab-${folder.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="file-explorer-panel"
                  tabIndex={isSelected ? 0 : -1}
                  className={`prod-folder-btn ${
                    isSelected ? 'is-selected' : ''
                  }`}
                  onClick={() => handleSelectFolder(folder.id)}
                  onKeyDown={(e) =>
                    handleTabListKeyDown(
                      e,
                      fileFolders,
                      index,
                      'folder-tab-',
                      handleSelectFolder,
                    )
                  }
                >
                  <span className="prod-folder-btn__left">
                    <FolderIcon size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>{folder.name}</span>
                  </span>
                  <span className="prod-folder-btn__count">
                    {folder.fileCount}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <div
          ref={panelRef}
          id="file-explorer-panel"
          role="tabpanel"
          aria-labelledby={`folder-tab-${activeFolder.id}`}
          className="prod-files__canvas"
        >
          <div className="prod-files__canvas-head">
            <div>
              <h4 className="prod-files__folder-name">{activeFolder.name}</h4>
              <p className="prod-files__folder-desc">
                {activeFolder.description}
              </p>
            </div>
            <span className="prod-status-pill">
              {folderFiles.length} {folderFiles.length === 1 ? 'file' : 'files'}
            </span>
          </div>

          <div className="prod-files__list" role="region" aria-label="Shared files">
            {folderFiles.map((file) => {
              const FileIcon = FILE_ICONS[file.kind];
              const isSelected = file.id === activeFile.id;
              return (
                <button
                  key={file.id}
                  type="button"
                  aria-pressed={isSelected}
                  className={`prod-file-row ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setSelectedFileId(file.id)}
                >
                  <span className="prod-file-row__icon" aria-hidden="true">
                    <FileIcon size={16} strokeWidth={1.75} />
                  </span>
                  <div className="prod-file-row__main">
                    <span className="prod-file-row__name">{file.name}</span>
                    <span className="prod-file-row__meta">
                      {file.typeLabel} · {file.folderName} · {file.projectName}{' '}
                      · {file.owner}
                    </span>
                  </div>
                  <div className="prod-file-row__right">
                    <span className="prod-file-row__size">{file.size}</span>
                    <span className="prod-file-row__updated">
                      {file.updated}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="prod-file-preview-bar">
            <div className="prod-file-preview-bar__left">
              <ActiveFileIcon size={16} strokeWidth={1.75} aria-hidden="true" />
              <div>
                <p className="prod-file-preview-bar__title">
                  {activeFile.name}
                </p>
                <p className="prod-file-preview-bar__summary">
                  {activeFile.summary}
                </p>
              </div>
            </div>
            <div className="prod-file-preview-bar__tags">
              <span>{activeFile.projectName}</span>
              <span>Owner: {activeFile.owner}</span>
              <span>{activeFile.size}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
