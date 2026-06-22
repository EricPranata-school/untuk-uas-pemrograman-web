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
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { TampilPesan } from "./services";

const PenggunaUpdate = () => {
  const navigate = useNavigate();

  const { id } = useParams();

  const selectSatuPengguna = async () => {};

  useEffect(() => {
    selectSatuPengguna();
  }, []);

  const handleUpdate = async () => {};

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
              <Text>Form Update Pengguna</Text>
            </CardTitle>
          </CardHeader>
          <CardBody gapY="10px">
            <Input placeholder="Username" type="text" value={username} />
            <Input placeholder="Password" type="password" value={password} />
            <Input placeholder="Nama" type="text" value={nama} />
            <Button backgroundColor="teal" color="white" borderRadius="10px">
              <Text>Update Pengguna</Text>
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

export default PenggunaUpdate;
