import React, { useCallback } from 'react';
import { useAppContext } from '@/lib/AppContext';
import styles from './UploadArea.module.css';

export default function UploadArea() {
    const { addFile } = useAppContext();

    const onFilesSelected = useCallback(
        (files: FileList | null) => {
            if (!files) return;
            Array.from(files).forEach(file => addFile(file));
        },
        [addFile]
    );

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        onFilesSelected(e.dataTransfer.files);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };

    return (
        <div
            className={styles.uploadArea}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
        >
            <input
                type="file"
                multiple
                onChange={e => onFilesSelected(e.target.files)}
                className={styles.fileInput}
            />
            <p>Drag &amp; drop files here, or click to select</p>
        </div>
    );
}
