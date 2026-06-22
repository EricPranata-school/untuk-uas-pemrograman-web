import {
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  CardRoot,
  CardTitle,
  Center,
  Image,
  Input,
  Text,
} from "@chakra-ui/react";

import { Toaster } from "../components/ui/toaster";

import logo from "../assets/icons/logo.png";
import axios, { Axios } from "axios";
import { useEffect, useState } from "react";
import { data, useNavigate } from "react-router-dom";
import { TampilPesan } from "./services";
import { MdSettingsInputAntenna } from "react-icons/md";

const Login = () => {
  const [nama,setnama] = useState([])
  const [password, setpassword] = useState([])

  const navigate = useNavigate();

  const handleLogin = async () => {
    const response = await axios.post("http://localhost/api/proseslogin.php", {username: nama,password: password})
    // console.log(response ["data"]["STATUS"])
    if (response ["data"]["STATUS"]="BERHASIL"){
      navigate("/dashboard")
    }
  };

  return (
    <>
      <Box
        backgroundColor="teal"
        width="100dvw"
        height="100dvh"
        display="flex"
        flexDirection="row"
        justifyContent="center"
        alignItems="center"
      >
        <Toaster />
        <CardRoot borderRadius="20px" backgroundColor="white" color="black">
          <CardHeader>
            <CardTitle>
              <Center>
                <Image src={logo} width="100px" />
              </Center>
              <Text textAlign="center">My Inventory</Text>
            </CardTitle>
            <CardBody gapY="10px">
              <Input placeholder="Username" type="text" onChange={(e) => {setnama(e.target.value)}}/>
              <Input placeholder="Password" type="password" onChange={(e) => {setpassword(e.target.value)}} />
              <Button backgroundColor="teal" color="white" borderRadius="10px" onClick={()=>{handleLogin()}}>
                <Text>LOGIN</Text>
              </Button>
            </CardBody>
          </CardHeader>
        </CardRoot>
      </Box>
    </>
  );
};

export default Login;
