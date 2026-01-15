import React, { useState, useEffect, useRef } from 'react';

const DraggableWindow = ({ children, title = "guest@portfolio: ~" }) => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [size, setSize] = useState({ width: 800, height: 600 });
    const [isDragging, setIsDragging] = useState(false);
    const [isResizing, setIsResizing] = useState(false);
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

    const windowRef = useRef(null);

    useEffect(() => {
        // Center initially
        const centerX = (window.innerWidth - 800) / 2;
        const centerY = (window.innerHeight - 600) / 2;
        setPosition({ x: centerX, y: centerY });
    }, []);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (isDragging) {
                setPosition({
                    x: e.clientX - dragOffset.x,
                    y: e.clientY - dragOffset.y
                });
            } else if (isResizing) {
                setSize({
                    width: Math.max(400, e.clientX - position.x),
                    height: Math.max(300, e.clientY - position.y)
                });
            }
        };

        const handleMouseUp = () => {
            setIsDragging(false);
            setIsResizing(false);
        };

        if (isDragging || isResizing) {
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, isResizing, dragOffset, position]);

    const startDrag = (e) => {
        // Only allow left click and not on buttons
        if (e.button !== 0 || e.target.closest('.mac-buttons')) return;
        setIsDragging(true);
        setDragOffset({
            x: e.clientX - position.x,
            y: e.clientY - position.y
        });
    };

    const startResize = (e) => {
        e.stopPropagation();
        setIsResizing(true);
    };

    return (
        <div
            className="mac-window"
            style={{
                left: position.x,
                top: position.y,
                width: size.width,
                height: size.height,
                position: 'absolute',
                transform: 'none' // Override previous centering if any
            }}
            ref={windowRef}
        >
            <div className="mac-header" onMouseDown={startDrag} style={{ cursor: 'grab' }}>
                <div className="mac-buttons">
                    <div className="mac-button red"></div>
                    <div className="mac-button yellow"></div>
                    <div className="mac-button green"></div>
                </div>
                <div className="mac-title">{title}</div>
            </div>
            {children}
            <div className="resize-handle" onMouseDown={startResize}></div>
        </div>
    );
};

export default DraggableWindow;
