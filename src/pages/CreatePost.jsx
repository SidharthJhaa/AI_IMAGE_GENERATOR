import React , {useState} from 'react'
import styled from 'styled-components'
import GenerateImageForm from '../components/GenerateImageForm';
import GeneratedImageCard from '../components/GeneratedImageCard';

const Container = styled.div`
  height: 100vh;
  width: 100%;
  overflow-y: scroll;
  background: ${({ theme }) => theme.bg};
  padding: 30px 30px;
  padding-bottom: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 20px;
  @media (max-width: 768px) {
  padding: 6px 10px;
}
`;

const Wrapper = styled.div`
  width: 100%;
  height: fit-content;
  display: flex;
  max-width: 1200px;
  gap: 40px;
  justify-content: center;
  align-items: center;
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const CreatePost = () => {
  const[GeneratedImageLoading, setGeneratedImageLoading] = useState(false);
  const[CreatePostLoading, setCreatePostLoading] = useState(false);
  const [post, setpost] = useState({
    name: "",
    prompt: "",
    photo: "",
  })
  return (
    <Container> 
      <Wrapper>
        <GenerateImageForm 
        post={post} 
        setPost={setpost} 
        CreatePostLoading={CreatePostLoading } 
        setCreatePostLoading={setCreatePostLoading} 
        GeneratedImageLoading={GeneratedImageLoading} 
        setGeneratedImageLoading={setGeneratedImageLoading}/>
        <GeneratedImageCard src={post?.photo} loading={GeneratedImageLoading} />
      </Wrapper> 
    </Container>
  )
}

export default CreatePost
