import React from 'react'
import styled from 'styled-components'
import Button from './button';
import TextInput from './TextInput';
import { AutoAwesome, CreateRounded} from '@mui/icons-material';

const Form = styled.div`
  width: 100%;
  display: flex;
  flex: 1;
  justify-content: center;
  flex-direction: column;
  gap: 90px;
  justify-content: center;
  padding: 16px 30px;
`

const Top = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Title = styled.div`
  font-size: 27px;
  font-weight: 500;
  color: ${({ theme}) => theme.text_primary};
`;

const Desc = styled.div`
  font-size: 17px;
  font-weight: 400;
  color: ${({ theme}) => theme.text_secondary};
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  font-size: 12px;
  font-weight: 400;
  color: ${({ theme}) => theme.text_secondary};
`;

const Actions = styled.div`
  flex: 1;
  display: flex;  
  gap: 10px;
`;

const GenerateImageForm = ( {post,setPost,CreatePostLoading,setCreatePostLoading,GeneratedImageLoading,setGeneratedImageLoading } ) => {
  const GenerateImageFun = () =>{
    setGeneratedImageLoading(true);
  }
  const CreatePostFun = () =>{
    setCreatePostLoading(true);
  }
  return (
    <Form>
      <Top>
        <Title>Generate Your Image With Prompt</Title>
        <Desc>Write Your Prompt According To The Image You Want To Generate</Desc>
      </Top>
      <Body>
        <TextInput 
        label="Author" 
        placeholder="Enter your name..." 
        name="name"
        value={post.name}
        handelChange={(e)=> setPost({...post, name: e.target.value})}
        />
        <TextInput 
        label="Prompt" 
        placeholder="Describe the image to generate..." 
        name="prompt"
        rows="8" 
        textArea 
        value={post.prompt}
        handelChange={(e)=> setPost({...post,prompt:e.target.value })}
        />
        ***You Can Post The AI Generated Image To The Community***  
      </Body>
      <Actions>
        <Button 
        text="Generate Image" 
        flex leftIcon={<AutoAwesome/>} 
        isLoading={GeneratedImageLoading}
        isDisabled={post.prompt === ""}
        onClick = {() => GenerateImageFun()}
        />
        <Button 
        text="Post Image" 
        type="secondary" 
        flex leftIcon={<CreateRounded/>} 
        isLoading={CreatePostLoading}
        isDisabled={post.name === "" || post.prompt === "" || post.photo === ""}
        onClick={()=> CreatePostFun()}
        />
      </Actions>
    </Form>

  );
};

export default GenerateImageForm
