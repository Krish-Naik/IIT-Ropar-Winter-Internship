enum Role {
    Doctor,
    Nurse,
    Admin
}
interface Staff {
    id: number;
    name: string;
    role: Role;
}
const staffMembers: Staff[] = [
    { id: 1, name: "Alice", role: Role.Doctor },
    { id: 2, name: "Bob", role: Role.Nurse },
    { id: 3, name: "Charlie", role: Role.Admin },
    { id: 4, name: "David", role: Role.Doctor },
    { id: 5, name: "Eve", role: Role.Nurse }
];

function staffSummary(staffMembers: Staff[]):void{
    for(let member of staffMembers){
        console.log(`ID: ${member.id}, Name: ${member.name}, Role: ${Role[member.role]}`);
    }
}
staffSummary(staffMembers);
