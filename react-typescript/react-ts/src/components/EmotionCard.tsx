import React from "react";
import styled from "@emotion/styled";

interface CardProps {
    title: string;
    description: string;
}

const CardContainer = styled.div`
    border: 1px solid #ccc;
    border-raduis: 8px;
    padding: 16px;
    max-width: 300px;
    background: #fafafa;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

const CardTitle = styled.h2`
    margin: 0 0 8px 0;
    font-size: 1.5rem;
`;

const CardDescription = styled.p`
margin: 0;
font-size: 1rem;
color: #555;
`;

const EmotionCard: React.FC<CardProps> = ({ title, description}) => {
    return (
        <CardContainer>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
        </CardContainer>
    );
};

export default EmotionCard;