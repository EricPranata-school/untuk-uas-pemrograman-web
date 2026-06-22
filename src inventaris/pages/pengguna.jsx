import {
  Box,
  Button,
  CloseButton,
  Dialog,
  Heading,
  Portal,
  Select,
  Table,
  Text,
  createListCollection,
} from "@chakra-ui/react";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

const Pengguna = () => {
  const selectPengguna = async () => {};
  const handleHapus = async (id) => {
    // console.log(id)
    response = await axios.post("http://localhost/api/penggunadelete.php", {id: id})
    // console.log(response)
    console.log(response["data"])
    if ((response)["data"]["STATUS"]="BERHASIL"){
      getpengguna()
    }
  };
  const [user, setUser] = useState([]);
  let response
  useEffect(() => {
    selectPengguna();
  }, []);

  const getpengguna = async ()=>{
    response = await axios.get("http://localhost/api/penggunaread.php")
    console.log((response)["data"])
    if ((response)["data"]["STATUS"]="BERHASIL"){
      setUser((response)["data"]["DATA"])
    }
  }

  useEffect(()=>{
    console.log(getpengguna())
  },[])

  return (
    <>
      <Heading size="xl" textAlign="center" padding="10px">
        Tabel Pengguna
      </Heading>

      <Box padding="10px">
        <Button as={Link} to="tambah" variant="solid" bgColor="teal" onClick={
          Navigate("/pengguna/tambah")
        }>
          Tambah Pengguna
        </Button>
      </Box>
      <Table.Root>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader>No</Table.ColumnHeader>
            <Table.ColumnHeader>Nama</Table.ColumnHeader>
            <Table.ColumnHeader>Username</Table.ColumnHeader>
            <Table.ColumnHeader>Password</Table.ColumnHeader>
            <Table.ColumnHeader>Aksi</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {user.map((item, index) => (
            <Table.Row key={item.id}>
              <Table.Cell>{index + 1}</Table.Cell>
              <Table.Cell>{item.nama}</Table.Cell>
              <Table.Cell>{item.username}</Table.Cell>
              <Table.Cell>{item.password}</Table.Cell>
              <Table.Cell>
                <Button
                  as={Link}
                  to={`update/${item.id}`}
                  margin="2px"
                  bgColor="blue.400"
                >
                  Ubah
                </Button>

                <Dialog.Root>
                  <Dialog.Trigger asChild>
                    <Button margin="2px" bgColor="red.400">
                      Hapus
                    </Button>
                  </Dialog.Trigger>
                  <Portal>
                    <Dialog.Backdrop />
                    <Dialog.Positioner>
                      <Dialog.Content>
                        <Dialog.Header>
                          <Dialog.Title>Konfirmasi Hapus</Dialog.Title>
                        </Dialog.Header>
                        <Dialog.Body>
                          <Text>
                            Apakah Anda yakin hapus data {item.nama} ?
                          </Text>
                        </Dialog.Body>
                        <Dialog.Footer>
                          <Dialog.ActionTrigger asChild>
                            <Button bgColor="red.500"
                              onClick={()=>{
                                handleHapus(item.id)
                              }}  
                            >Hapus</Button>
                          </Dialog.ActionTrigger>
                        </Dialog.Footer>
                      </Dialog.Content>
                    </Dialog.Positioner>
                  </Portal>
                </Dialog.Root>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </>
  );
};

export default Pengguna;
