import React, { useState } from "react";

export const Circle = (props) => {
    const baseStyle = { width: '180px', height: '180px' };
    const glowStyle = { boxShadow: "0 0 50px 20px #ffcc00, 0 0 100px 30px #ffcc00, 0 0 150px 40px #ffcc00" };

    return (
        <div
            id={props.id}
            className={`p-5 rounded-circle ${props.bgColor}`}
            onClick={props.onClick}
            style={props.isActive ? { ...baseStyle, ...glowStyle } : baseStyle}
        >
        </div>
    );
};


// boxShadow: "0 0 5px #fff, 0 0 10px #fff, 0 0 15px #ffd700, 0 0 20px #ffd700, 0 0 25px #ffd700, 0 0 30px #ffcc00"
