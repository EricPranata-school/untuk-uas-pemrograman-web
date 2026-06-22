import {
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Heading,
  Input,
  Text,
} from "@chakra-ui/react";
import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { TampilPesan } from "./services";
import { MdSettingsInputAntenna } from "react-icons/md";

const PenggunaCreate = () => {
  const navigate = useNavigate();

  const [nama,setnama] = useState("")
  const [passowrd,setpassowrd] = useState("")
  const [username,setusername] = useState("")

  let respons

  const handleTambah = async () => {
    respons = await axios.post("http://localhost/api/penggunainsert.php", {username: username, password: passowrd, nama: nama})
    // console.log(respons["data"]["STATUS"])
    if (respons["data"]["STATUS"]="BERHASIL"){
      navigate("/dashboard/pengguna")
    }
  };

  return (
    <>
      <Box
        display="flex"
        flexDirection="column"
        width="100dvw"
        height="100dvh"
        justifyContent="center"
        alignItems="center"
      >
        <Card.Root width="50dvw" shadowColor="bg.emphasized" shadow="lg">
          <CardHeader>
            <CardTitle>
              <Text>Form Tambah Pengguna</Text>
            </CardTitle>
          </CardHeader>
          <CardBody gapY="10px">
            <Input placeholder="Username" type="text" onChange={(e)=>{setusername(e.target.value)}}/>
            <Input placeholder="Password" type="password" onChange={(e)=>{setpassowrd(e.target.value)}}/>
            <Input placeholder="Nama" type="text" onChange={(e)=>{setnama(e.target.value)}}/>
            <Button backgroundColor="teal" color="white" borderRadius="10px"
              onClick={()=>{
                handleTambah()
              }}
            >
              <Text>Tambah Pengguna</Text>
            </Button>
            <Button
              as={Link}
              to="/dashboard/pengguna"
              variant="outline"
              borderRadius="10px"
            >
              <Text>Kembali</Text>
            </Button>
          </CardBody>
        </Card.Root>
      </Box>
    </>
  );
};

export default PenggunaCreate;
