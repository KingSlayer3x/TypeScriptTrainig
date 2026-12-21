import React from "react";
import styled from "@emotion/styled";

interface ButtonProps {
    primary?: boolean;
    size?: 'small' | 'medium' | 'large';
}

const StyledButton = styled.button<ButtonProps>`
    background-color: ${props => (props.primary ? '#4CAF50' : '#e0e0e0')};
    color: ${props => (props.primary ? 'white' : 'black')};
    padding: ${props =>
        props.size === 'small'
            ? '4px 8px'
            : props.size === 'large'
            ? '12px 24px'
            : '8px 16px'};
    font-size: ${props =>
        props.size === 'large'
            ? '1.25rem'
            : props.size === 'small'
            ? '0.8rem'
            : '1rem'};
    border: none;
    border-raduis: 4px;
    cursor: pointer;

    &:hover {
    background-color: ${props =>
        props.primary ? '#45A049' : '#d5d5d5'};
    }
`;

const StyledButtonDemo: React.FC = () => {
    return (
        <div>
            <StyledButton primary size="small">Primary Small</StyledButton>
            <StyledButton primary size="large">Primary Large</StyledButton>
            <StyledButton size="medium">Default Mdeium</StyledButton>
        </div>
    );
};
export default StyledButtonDemo;