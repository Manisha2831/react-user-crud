import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import type { User } from "../types/Users";
import { DeleteOutline, Edit } from "@mui/icons-material";


interface Props {
    users: User[];
    onDelete: (id: number) => void;
    onEdit: (user: User) => void;
}

export default function UserList({ users, onDelete, onEdit }: Props) {
    if (users.length === 0) {
        return <p style={{ textAlign: "center" }}>No users found.</p>;
    }

    return (
        <TableContainer sx={{
            border: "1px solid #e0e0e0",
            borderRadius: "6px",
         
            margin: "0 auto"
        
        }}>
            <Table >
                <TableHead>
                    <TableRow sx={{ backgroundColor: "#f9fafb" }}>


                        <TableCell align="center"
                            sx={{ width: "150px", borderRight: "1px solid #e0e0e0" }}>First Name</TableCell>
                        <TableCell align="center" sx={{ width: "150px", borderRight: "1px solid #e0e0e0" }}>Last Name</TableCell>
                        <TableCell align="center" sx={{ width: "150px", borderRight: "1px solid #e0e0e0" }}>Email </TableCell>
                        <TableCell align="center" sx={{ width: "150px", borderRight: "1px solid #e0e0e0" }}>Phone Number</TableCell>
                        <TableCell align="center" sx={{ width: "150px", borderRight: "1px solid #e0e0e0" }}>Actions</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {users.map((user) => (
                        <TableRow
                            key={user.id}
                            hover
                            sx={{
                                cursor: "pointer",
                                "&:hover": {
                                    backgroundColor: "#D3D3D3   "
                                }
                            }}

                        >
                            <TableCell align="center">{user.firstName}</TableCell>
                            <TableCell align="center">{user.lastName}</TableCell>
                            <TableCell align="center">{user.email}</TableCell>
                            <TableCell align="center">{user.phone}</TableCell>
                            <TableCell align="center">
                                <Button onClick={() => onEdit(user)}><Edit /></Button>
                                <Button onClick={() => onDelete(user.id!)}> <DeleteOutline /></Button>

                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
