import { useEffect, useState } from 'react';
import { Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import api from '../services/api';
export default function Users() { const [users, setUsers] = useState([]); useEffect(() => { api.get('/users').then((r) => setUsers(r.data)); }, []); return <><Typography variant="h4">User Management</Typography><Paper><Table><TableHead><TableRow><TableCell>Name</TableCell><TableCell>Email</TableCell><TableCell>Role</TableCell><TableCell>Active</TableCell></TableRow></TableHead><TableBody>{users.map((u) => <TableRow key={u._id}><TableCell>{u.name}</TableCell><TableCell>{u.email}</TableCell><TableCell>{u.role}</TableCell><TableCell>{String(u.isActive)}</TableCell></TableRow>)}</TableBody></Table></Paper></>; }
