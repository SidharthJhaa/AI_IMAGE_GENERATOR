import React from 'react'
import styled from 'styled-components'
import {SearchOutlined} from "@mui/icons-material"

const SearchBarContainer = styled.div`
    max-width: 900px;
    display: flex;
    align-items: center;
    width: 100%;
    border: 1px solid ${({ theme}) => theme.text_primary + 90};
    border-radius: 8px;
    padding: 12px 16px;
    cursor: pointer;
    gap: 6px;
    @media (max-width: 768px) {
      max-width: 80%;
    }
`;

const SearchBar = () => {
  return (
    <SearchBarContainer>
      <SearchOutlined />
      <input style={{display:'flex', outline: 'none', border: 'none',  background: 'transparent', color: 'inherit'}} placeholder="Search With Prompt..." />
    </SearchBarContainer>
  )
}

export default SearchBar
