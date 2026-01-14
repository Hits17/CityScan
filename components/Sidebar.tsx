'use client';

import { useState } from 'react';
import { MessageSquare, FileText, Sparkles, Activity, Wind, Check, Send } from 'lucide-react';
import styles from './Sidebar.module.css';
import UploadArea from './UploadArea';
import { useAppContext } from '@/lib/AppContext';

export default function Sidebar() {
    const [activeTab, setActiveTab] = useState<'chat' | 'docs'>('chat');
    const [input, setInput] = useState('');
    const { uploadedFiles } = useAppContext();

    return (
        <div className={styles.sidebar}>
            <div className={styles.header}>
                <h1 className={styles.brand}>
                    <div
                        style={{
                            width: 24,
                            height: 24,
                            background: 'linear-gradient(135deg, #a78bfa, #f472b6)',
                            borderRadius: 6,
                        }}
                    />
                    CityScan
                </h1>
            </div>

            <div className={styles.nav}>
                <div
                    className={`${styles.navItem} ${activeTab === 'chat' ? styles.navItemActive : ''}`}
                    onClick={() => setActiveTab('chat')}
                >
                    <MessageSquare size={16} />
                    Assistant
                </div>
                <div
                    className={`${styles.navItem} ${activeTab === 'docs' ? styles.navItemActive : ''}`}
                    onClick={() => setActiveTab('docs')}
                >
                    <FileText size={16} />
                    Documents
                </div>
            </div>

            <div className={styles.content}>
                {activeTab === 'chat' ? (
                    <>
                        <div className={`${styles.message} ${styles.messageAgent}`}>
                            <div className={styles.agentHeader}>
                                <Sparkles size={12} className="text-purple-400" />
                                <span>Gemini 3 Pro</span>
                            </div>
                            Hello! I'm your CityScan agent. Upload a site survey or ask me to design a structure to get started.
                        </div>

                        <div className={`${styles.message} ${styles.messageUser}`}>
                            Design a community center with a solar roof.
                        </div>

                        <div className={`${styles.message} ${styles.messageAgent}`}>
                            <div className={styles.agentHeader}>
                                <Sparkles size={12} className="text-purple-400" />
                                <span>Gemini 3 Pro</span>
                            </div>
                            <p>I've generated a 3D visual for the community center.</p>
                            <div className={styles.toolCall}>
                                <Activity size={14} />
                                <span>Calculating energy yield...</span>
                            </div>
                            <div className={styles.toolCall}>
                                <Wind size={14} />
                                <span>Analyzing wind load...</span>
                            </div>
                        </div>

                        {/* Uploaded Files List */}
                        {uploadedFiles.length > 0 && (
                            <div className={styles.uploadedFiles}>
                                {uploadedFiles.map((file, idx) => (
                                    <div key={idx} className={styles.fileItem}>
                                        <div className={styles.fileIcon}>FILE</div>
                                        <div className={styles.fileInfo}>
                                            <strong>{file.name}</strong>
                                            <span>{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                ) : (
                    <>
                        <div className={styles.fileItem}>
                            <div className={styles.fileIcon}>PDF</div>
                            <div className={styles.fileInfo}>
                                <strong>Site Survey.pdf</strong>
                                <span>14.2 MB • Uploaded 2 mins ago</span>
                            </div>
                            <div style={{ color: '#4ade80' }}>
                                <Check size={16} />
                            </div>
                        </div>
                        <div className={styles.fileItem}>
                            <div className={styles.fileIcon} style={{ background: 'rgba(56, 189, 248, 0.2)', color: '#38bdf8' }}>
                                DOC
                            </div>
                            <div className={styles.fileInfo}>
                                <strong>Zoning_Bylaws_2026.pdf</strong>
                                <span>264 Pages • Indexed</span>
                            </div>
                            <div style={{ color: '#4ade80' }}>
                                <Check size={16} />
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* Input Area */}
            <div className={styles.inputArea}>
                <input
                    type="text"
                    className={styles.input}
                    placeholder="Ask anything..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button className={styles.btn}>
                    <Send size={18} />
                </button>
            </div>
        </div>
    );
}
