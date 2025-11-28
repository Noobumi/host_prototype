// Hardcoded test data for the prototype
const userData = [
    {
        id: 1,
        firstName: "Juan",
        middleName: "Santos",
        lastName: "Dela Cruz",
        age: 28,
        birthDate: { day: 15, month: "March", year: 1997 },
        address: { sitio: "Riverside", barangay: "San Jose", municipality: "San Pablo" },
        block: "Block A"
    },
    {
        id: 2,
        firstName: "Maria",
        middleName: "Garcia",
        lastName: "Reyes",
        age: 34,
        birthDate: { day: 22, month: "July", year: 1991 },
        address: { sitio: "Hillside", barangay: "San Jose", municipality: "San Pablo" },
        block: "Block B"
    },
    {
        id: 3,
        firstName: "Pedro",
        middleName: "Cruz",
        lastName: "Martinez",
        age: 45,
        birthDate: { day: 8, month: "January", year: 1980 },
        address: { sitio: "Riverside", barangay: "Santa Maria", municipality: "San Pablo" },
        block: "Block A"
    },
    {
        id: 4,
        firstName: "Ana",
        middleName: "Lopez",
        lastName: "Fernandez",
        age: 22,
        birthDate: { day: 30, month: "September", year: 2003 },
        address: { sitio: "Downtown", barangay: "San Jose", municipality: "Los Baños" },
        block: "Block C"
    },
    {
        id: 5,
        firstName: "Carlos",
        middleName: "Ramos",
        lastName: "Torres",
        age: 31,
        birthDate: { day: 12, month: "May", year: 1994 },
        address: { sitio: "Hillside", barangay: "Santa Maria", municipality: "San Pablo" },
        block: "Block B"
    },
    {
        id: 6,
        firstName: "Rosa",
        middleName: "Mendoza",
        lastName: "Santos",
        age: 26,
        birthDate: { day: 5, month: "November", year: 1999 },
        address: { sitio: "Downtown", barangay: "San Antonio", municipality: "Los Baños" },
        block: "Block C"
    },
    {
        id: 7,
        firstName: "Miguel",
        middleName: "Diaz",
        lastName: "Castro",
        age: 39,
        birthDate: { day: 18, month: "April", year: 1986 },
        address: { sitio: "Riverside", barangay: "San Jose", municipality: "San Pablo" },
        block: "Block A"
    },
    {
        id: 8,
        firstName: "Isabel",
        middleName: "Gonzales",
        lastName: "Morales",
        age: 29,
        birthDate: { day: 25, month: "December", year: 1995 },
        address: { sitio: "Hillside", barangay: "Santa Maria", municipality: "San Pablo" },
        block: "Block B"
    },
    {
        id: 9,
        firstName: "Jose",
        middleName: "Flores",
        lastName: "Jimenez",
        age: 52,
        birthDate: { day: 3, month: "February", year: 1973 },
        address: { sitio: "Downtown", barangay: "San Antonio", municipality: "Los Baños" },
        block: "Block C"
    },
    {
        id: 10,
        firstName: "Carmen",
        middleName: "Vargas",
        lastName: "Ruiz",
        age: 24,
        birthDate: { day: 14, month: "June", year: 2001 },
        address: { sitio: "Riverside", barangay: "Santa Maria", municipality: "San Pablo" },
        block: "Block A"
    },
    {
        id: 11,
        firstName: "Ramon",
        middleName: "Herrera",
        lastName: "Ortiz",
        age: 41,
        birthDate: { day: 27, month: "August", year: 1984 },
        address: { sitio: "Hillside", barangay: "San Jose", municipality: "San Pablo" },
        block: "Block B"
    },
    {
        id: 12,
        firstName: "Elena",
        middleName: "Silva",
        lastName: "Ramirez",
        age: 33,
        birthDate: { day: 9, month: "October", year: 1992 },
        address: { sitio: "Downtown", barangay: "San Antonio", municipality: "Los Baños" },
        block: "Block C"
    },
    {
        id: 13,
        firstName: "Francisco",
        middleName: "Navarro",
        lastName: "Perez",
        age: 47,
        birthDate: { day: 20, month: "March", year: 1978 },
        address: { sitio: "Riverside", barangay: "San Jose", municipality: "San Pablo" },
        block: "Block A"
    },
    {
        id: 14,
        firstName: "Teresa",
        middleName: "Castillo",
        lastName: "Gomez",
        age: 30,
        birthDate: { day: 11, month: "July", year: 1995 },
        address: { sitio: "Hillside", barangay: "Santa Maria", municipality: "San Pablo" },
        block: "Block B"
    },
    {
        id: 15,
        firstName: "Antonio",
        middleName: "Aguilar",
        lastName: "Sanchez",
        age: 36,
        birthDate: { day: 6, month: "January", year: 1989 },
        address: { sitio: "Downtown", barangay: "San Antonio", municipality: "Los Baños" },
        block: "Block C"
    },
    {
        id: 16,
        firstName: "Luz",
        mendleName: "Delgado",
        lastName: "Romero",
        age: 27,
        birthDate: { day: 16, month: "September", year: 1998 },
        address: { sitio: "Riverside", barangay: "Santa Maria", municipality: "San Pablo" },
        block: "Block A"
    },
    {
        id: 17,
        firstName: "Ricardo",
        middleName: "Medina",
        lastName: "Alvarez",
        age: 43,
        birthDate: { day: 23, month: "May", year: 1982 },
        address: { sitio: "Hillside", barangay: "San Jose", municipality: "San Pablo" },
        block: "Block B"
    },
    {
        id: 18,
        firstName: "Dolores",
        middleName: "Suarez",
        lastName: "Nunez",
        age: 38,
        birthDate: { day: 28, month: "November", year: 1987 },
        address: { sitio: "Downtown", barangay: "San Antonio", municipality: "Los Baños" },
        block: "Block C"
    },
    {
        id: 19,
        firstName: "Gabriel",
        middleName: "Rivera",
        lastName: "Iglesias",
        age: 25,
        birthDate: { day: 1, month: "April", year: 2000 },
        address: { sitio: "Riverside", barangay: "San Jose", municipality: "San Pablo" },
        block: "Block A"
    },
    {
        id: 20,
        firstName: "Sofia",
        middleName: "Moreno",
        lastName: "Gallego",
        age: 35,
        birthDate: { day: 19, month: "December", year: 1989 },
        address: { sitio: "Hillside", barangay: "Santa Maria", municipality: "San Pablo" },
        block: "Block B"
    }
];

// Helper function to get full name
function getFullName(user) {
    return `${user.firstName} ${user.middleName || ''} ${user.lastName}`.replace(/\s+/g, ' ').trim();
}

// Helper function to calculate age from birth date
function calculateAge(birthDate) {
    const monthMap = {
        "January": 0, "February": 1, "March": 2, "April": 3,
        "May": 4, "June": 5, "July": 6, "August": 7,
        "September": 8, "October": 9, "November": 10, "December": 11
    };
    
    const birthDateObj = new Date(birthDate.year, monthMap[birthDate.month], birthDate.day);
    const today = new Date();
    let age = today.getFullYear() - birthDateObj.getFullYear();
    const monthDiff = today.getMonth() - birthDateObj.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDateObj.getDate())) {
        age--;
    }
    
    return age;
}
