import { CircularProgress } from '@mui/material';
import React from 'react'
import styled from 'styled-components'

const Container = styled.div`
    min-height: 300px;
    flex : 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border: 2px dashed ${({ theme}) => theme.yellow};
    border-radius: 20px;
    color: ${({ theme}) => theme.arrow + 80};
    padding: 16px;
    width: 100%;
    height: 600px;

`;

const Image = styled.img`
    width: 100%;
    height: 100%;
    border-radius: 12px;
    object-fit: cover;
    background: ${({ theme}) => theme.purple + 50};
`;
const GeneratedImageCard = ({src,loading}) => {
  return (
    <Container>
        {
            loading ? (
                <>
                <CircularProgress style={{color:"inherit", width: "24px", height: "24px" }}/>
                Generating Your Image...
                </>
            ) : (
                <>{src ? <Image src={src}/> : <>Write a prompt to generate image</>}</>
            )}
    </Container>
  );
};

export default GeneratedImageCard
