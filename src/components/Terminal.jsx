import React, { useState, useEffect, useRef } from 'react';
import profileData from '../data/profile.json';
import projectsData from '../data/projects.json';

const Terminal = () => {
    const [input, setInput] = useState('');
    const [history, setHistory] = useState([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const containerRef = useRef(null);
    const inputRef = useRef(null);

    const welcomeMessage = [
        "Welcome to PortfolioOS v1.0.0",
        `Name: ${profileData.name}`,
        "- Creating beautiful, functional web experiences with modern technologies and thoughtful design.",
        "--------------------------------------------",
        // "Available Commands:",
        // "  help      - View all commands",
        // "  about     - About me",
        // "  skills    - View skills",
        // "  projects  - View projects",
        // "  contact   - Contact info",
        // "  resume    - Download resume",
        // "--------------------------------------------",
        "Type 'help' to get started."
    ];

    useEffect(() => {
        // Initial welcome message
        setHistory(welcomeMessage.map(line => ({ type: 'output', content: line })));
        if (inputRef.current) inputRef.current.focus();
    }, []);

    useEffect(() => {
        // Auto scroll to bottom
        if (containerRef.current) {
            containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
    }, [history]);

    const handleCommand = (cmd) => {
        const trimmedCmd = cmd.trim().toLowerCase();
        const args = trimmedCmd.split(' ').slice(1);
        const command = trimmedCmd.split(' ')[0];

        let output = null;

        switch (command) {
            case 'help':
                output = (
                    <div className="help-table">
                        {Object.entries(profileData.commands_help).map(([key, desc]) => (
                            <React.Fragment key={key}>
                                <span>{key}</span>
                                <span>{desc}</span>
                            </React.Fragment>
                        ))}
                    </div>
                );
                break;

            case 'whoami':
                output = (
                    <div>
                        <div className="ascii-art">
                            {`
   __
 _/o |  _${profileData.name}_
( \_/_  ${profileData.title}
 /   \\
               `}
                        </div>
                        <p>{profileData.bio}</p>
                        <p>
                            {Object.entries(profileData.social_links).map(([platform, url]) => (
                                <span key={platform} style={{ marginRight: '1rem' }}>
                                    <a href={url} target="_blank" rel="noopener noreferrer" className="project-link">
                                        {platform}
                                    </a>
                                </span>
                            ))}
                        </p>
                    </div>
                );
                break;

            case 'about':
                output = (
                    <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.5' }}>
                        {profileData.bio}
                    </div>
                );
                break;

            case 'skills':
                output = (
                    <div>
                        <div style={{ marginBottom: '0.5rem', fontWeight: 'bold' }}>Technical Skills:</div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {profileData.skills.map(skill => (
                                <span key={skill} style={{ border: '1px solid var(--terminal-green)', padding: '0.2rem 0.5rem' }}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                );
                break;

            case 'contact':
                output = (
                    <div>
                        <div>Email: <a href={`mailto:${profileData.contact_info.email}`} className="project-link">{profileData.contact_info.email}</a></div>
                        <div>Phone: {profileData.contact_info.phone}</div>
                        <div style={{ marginTop: '0.5rem' }}>
                            {Object.entries(profileData.social_links).map(([platform, url]) => (
                                <span key={platform} style={{ marginRight: '1rem' }}>
                                    <a href={url} target="_blank" rel="noopener noreferrer" className="project-link">
                                        {platform}
                                    </a>
                                </span>
                            ))}
                        </div>
                    </div>
                );
                break;

            case 'resume':
                output = (
                    <div>
                        Downloading resume...
                        <a href={profileData.resume_url} download className="project-link">Click here if not started</a>
                    </div>
                );
                const link = document.createElement('a');
                link.href = profileData.resume_url;
                link.download = 'resume.pdf';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                break;

            case 'projects':
                output = (
                    <div>
                        {projectsData.map(project => (
                            <div key={project.id} className="project-card">
                                <div className="project-title">{project.title} <span style={{ fontSize: '0.8rem', fontWeight: 'normal' }}>({project.date})</span></div>
                                <div>{project.description}</div>
                                <div className="project-tech">Tech: {project.tech_stack.join(', ')}</div>
                                <div style={{ marginTop: '0.5rem' }}>
                                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                                        View Project
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                );
                break;

            case 'clear':
                setHistory([]);
                return;

            case 'banner':
                setHistory(prev => [...prev, ...welcomeMessage.map(line => ({ type: 'output', content: line }))]);
                return;

            case 'repo':
                window.open(`${profileData.social_links.github}/portfolio-`, '_blank');
                output = <div>Opening GitHub repository...</div>;
                break;

            case '':
                break;

            default:
                output = <div className="error-msg">Command not found: {command}. Type 'help' for commands.</div>;
        }

        if (command) {
            setHistory(prev => [
                ...prev,
                { type: 'command', content: cmd },
                { type: 'output', content: output }
            ]);
        } else {
            setHistory(prev => [...prev, { type: 'command', content: '' }]);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleCommand(input);
            setInput('');
            setHistoryIndex(-1);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            const commands = history.filter(item => item.type === 'command').map(item => item.content);
            if (commands.length > 0) {
                const newIndex = historyIndex === -1 ? commands.length - 1 : Math.max(0, historyIndex - 1);
                setHistoryIndex(newIndex);
                setInput(commands[newIndex]);
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            const commands = history.filter(item => item.type === 'command').map(item => item.content);
            if (historyIndex !== -1) {
                const newIndex = historyIndex + 1;
                if (newIndex >= commands.length) {
                    setHistoryIndex(-1);
                    setInput('');
                } else {
                    setHistoryIndex(newIndex);
                    setInput(commands[newIndex]);
                }
            }
        }
    };

    const focusInput = () => {
        if (inputRef.current) inputRef.current.focus();
    }

    return (
        <div className="terminal-container" ref={containerRef} onClick={focusInput}>
            {history.map((item, index) => (
                <div key={index} className="output-line">
                    {item.type === 'command' ? (
                        <div className="prompt-line">
                            <span className="prompt-text">guest@portfolio:~$</span>
                            <span>{item.content}</span>
                        </div>
                    ) : (
                        <div>{item.content}</div>
                    )}
                </div>
            ))}

            <div className="prompt-line">
                <span className="prompt-text">guest@portfolio:~$</span>
                <input
                    ref={inputRef}
                    type="text"
                    className="input-field"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    autoFocus
                    spellCheck="false"
                    autoComplete="off"
                />
            </div>
        </div>
    );
};

export default Terminal;
