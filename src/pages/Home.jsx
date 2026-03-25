import React from 'react'
import styled from 'styled-components'
import star from "../images/anguilla.png"
import brain from "../images/ai-symbol.png"
import SearchBar from '../components/SearchBar';
import ImageCard from '../components/ImageCard';

const Container = styled.div`
  height: 100%;
  overflow-y: scroll;
  background: ${({ theme }) => theme.bg};
  padding: 30px 30px;
  padding-bottom: 50px;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 20px;
  @media (max-width: 768px) {
  padding: 6px 10px;
}
`;

const Headline = styled.div`
  font-size: 24px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_primary};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  @media (max-width: 768px){
    padding: 5px 10px;
    font-size: 21px;
  }
`;
const Span = styled.div`
font-size: 24px;
  font-weight: 800;
  color: ${({ theme }) => theme.secondary};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: row;
    @media (max-width: 768px){
    font-size: 20px;
  }
`;

const Wrapper = styled.div`
  display: flex;
  width: 100%;
  max-width: 1400px;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  padding: 32px 0;
`;

const CardWrapper = styled.div`
  display: grid;
  gap: 20px;
  @media (min-width: 1200px) and (max-width: 2000px) {
    grid-template-columns: repeat(4, 1fr);
  }
  @media (min-width: 640px) and (max-width: 1199px) {
    max-width: 900px;
    grid-template-columns: repeat(3, 1fr);
  }
  @media  (max-width: 639px) {
    max-width: 500px;
    grid-template-columns: repeat(2, 1fr);
  }
`;


const Home = () => {
  const item = {
  photo:"https://khirki.in/cdn/shop/files/Artboard_2_3ccbc9b1-eb46-459e-ab6c-3a761f4b1924.jpg?v=1747476321",
  author:"Sidharth Jha",
  prompt:"Wallpaper FlowerDesign",    
  };
  return (
    <Container>
      <Headline>
        Explore Popular Posts in the community!
        <Span style={{display: 'flex', alignItems: 'center', justifyContent: 'center', }}>
          Generated With
          <img src={star} alt="Star" width="50" height="50" /> 
          <img src={brain} alt="Brain" width="60" height="60"/>
        </Span>
      </Headline>
      <SearchBar/>
      <Wrapper>
          <CardWrapper>
             <ImageCard item={item} />
             <ImageCard item={item} />
             <ImageCard item={item} />
             <ImageCard item={item} />
             <ImageCard item={item} />
             <ImageCard item={item} />
             <ImageCard item={item} />
             <ImageCard item={item} />
             <ImageCard item={item} />
             <ImageCard item={item} />

          </CardWrapper>
      </Wrapper>
    </Container>
  )
}

export default Home