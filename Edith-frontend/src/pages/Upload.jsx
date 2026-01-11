import React, { useState } from 'react';
import { UploadCloud, File, X, CheckCircle, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Upload = () => {
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState(null);
    const [isUploading, setIsUploading] = useState(false);
    const navigate = useNavigate();

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile) {
            setFile(droppedFile);
        }
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setIsUploading(true);

        try {
            const formData = new FormData();
            formData.append("file", file);

            const predictResponse = await fetch("http://127.0.0.1:8000/predict", {
                method: "POST",
                body: formData
            });

            if (!predictResponse.ok) {
                throw new Error("Prediction failed");
            }

            const analysisData = await predictResponse.json();

            const gradcamResponse = await fetch(
            "http://127.0.0.1:8000/explain/pneumonia",
            {
                method: "POST",
                body: formData
            }
            );

            if (!gradcamResponse.ok) {
            throw new Error("Grad-CAM generation failed");
            }

            const gradcamData = await gradcamResponse.json();

            const imagePreview = URL.createObjectURL(file);
            const gradcamImage = `data:image/png;base64,${gradcamData.gradcam}`;

            const analysisId = Date.now();

            navigate(`/analysis/${analysisId}`, {
            state: {
                analysisData: analysisData,
                imagePreview: imagePreview,
                gradcamImage: gradcamImage
            }
            });

            setIsUploading(false);

        } catch (err) {
            console.error(err);
            setIsUploading(false);
            alert("Failed to analyze image");
        }
        };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Upload Scan</h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                Upload X-Ray or CT scans for AI analysis. Supported formats: DICOM, JPEG, PNG.
            </p>

            <div
                className="glass-panel"
                style={{
                    border: isDragging ? '2px dashed var(--color-primary)' : '2px dashed var(--glass-border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '4rem 2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    transition: 'all 0.2s',
                    backgroundColor: isDragging ? 'rgba(0, 194, 255, 0.05)' : 'var(--glass-bg)',
                    cursor: isUploading ? 'wait' : 'default'
                }}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                {!file && !isUploading && (
                    <>
                        <div style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '50%',
                            background: 'rgba(0, 194, 255, 0.1)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '1.5rem'
                        }}>
                            <UploadCloud size={40} color="var(--color-primary)" />
                        </div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Drag or click to upload scan</h3>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
                            DICOM, PNG, or JPG up to 50MB
                        </p>
                        <label className="btn btn-primary" style={{ cursor: 'pointer' }}>
                            Select File
                            <input type="file" hidden onChange={handleFileChange} accept="image/*" />
                        </label>
                    </>
                )}

                {file && !isUploading && (
                    <div style={{ width: '100%', maxWidth: '400px' }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            background: 'rgba(255,255,255,0.05)',
                            padding: '1rem',
                            borderRadius: 'var(--radius-md)',
                            marginBottom: '1.5rem'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <File size={24} color="var(--color-primary)" />
                                <div style={{ textAlign: 'left' }}>
                                    <p style={{ fontWeight: '500', fontSize: '0.9rem' }}>{file.name}</p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setFile(null)}
                                style={{ background: 'transparent', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer' }}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                            <button onClick={() => setFile(null)} className="btn btn-ghost">Cancel</button>
                            <button onClick={handleUpload} className="btn btn-primary">Run Analysis</button>
                        </div>
                    </div>
                )}

                {isUploading && (
                    <div style={{ width: '100%', maxWidth: '400px', textAlign: 'center' }}>
                        <div className="animate-pulse" style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '50%',
                            background: 'rgba(0, 194, 255, 0.1)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '1.5rem',
                            margin: '0 auto'
                        }}>
                            <AlertTriangle size={36} color="var(--color-primary)" />
                        </div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Triaging & Analyzing...</h3>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
                            Running Quality Check and MoE Routing
                        </p>
                        <div style={{
                            height: '6px',
                            background: 'rgba(255,255,255,0.1)',
                            borderRadius: '3px',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                height: '100%',
                                background: 'var(--color-primary)',
                                width: '60%',
                                animation: 'pulse-glow 1s infinite'
                            }}></div>
                        </div>
                    </div>
                )}
            </div>

            <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <div className="glass-panel" style={{ padding: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <CheckCircle size={20} color="var(--color-success)" style={{ marginTop: '2px' }} />
                    <div>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>Privacy First</h4>
                        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Local processing. No data leaves the device without encryption.</p>
                    </div>
                </div>
                <div className="glass-panel" style={{ padding: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <CheckCircle size={20} color="var(--color-success)" style={{ marginTop: '2px' }} />
                    <div>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>Auto-Triage</h4>
                        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Images are automatically checked for quality before analysis.</p>
                    </div>
                </div>
                <div className="glass-panel" style={{ padding: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <CheckCircle size={20} color="var(--color-success)" style={{ marginTop: '2px' }} />
                    <div>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>MoE Powered</h4>
                        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Routed to Tuberculosis or Pneumonia experts automatically.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Upload;
