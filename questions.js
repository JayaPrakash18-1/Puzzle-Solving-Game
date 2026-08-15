const questions = [

    {
        question: "Which data structure follows FIFO?",
        options: ["Stack", "Queue", "Tree", "Heap"],
        answer: "Queue"
    },
{
        question: "Which data structure follows FIFO?",
        options: ["LinkedList","Queue", "Tree", "Heap"],
        answer: "Queue"
    },
	
	{
		question: " What is not the main thing in recursion that need to understand by every one",
		options: ["functionCall", "base case", "DP", "StackOverFlow"],
		answer: "DP"
	},

	{
        question: "Which data structure follows FIFO?",
        options: ["LinkedList","Queue", "Tree", "Heap"],
        answer: "Queue"
    },

    {
        question: "Which keyword is used to inherit a class in Java?",
        options: ["implements", "extends", "inherits", "super"],
        answer: "extends"
    },

    {
        question: "Which SQL command is used to retrieve data?",
        options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
        answer: "SELECT"
    },
    {
    question: "Which protocol is used to assign IP addresses dynamically?",
    options: ["DNS", "DHCP", "HTTP", "FTP"],
    answer: "DHCP"
},
{
    question: "Which layer of the OSI model is responsible for routing?",
    options: ["Transport", "Network", "Session", "Application"],
    answer: "Network"
},
{
    question: "What is the default port number of HTTP?",
    options: ["20", "21", "80", "443"],
    answer: "80"
},
{
    question: "Which protocol is used to securely browse websites?",
    options: ["HTTP", "FTP", "HTTPS", "SMTP"],
    answer: "HTTPS"
},
{
    question: "Which device forwards packets based on IP addresses?",
    options: ["Hub", "Switch", "Router", "Repeater"],
    answer: "Router"
},
{
    question: "Which device operates at the Data Link layer?",
    options: ["Router", "Switch", "Gateway", "Modem"],
    answer: "Switch"
},
{
    question: "Which protocol translates domain names into IP addresses?",
    options: ["ARP", "DNS", "DHCP", "SMTP"],
    answer: "DNS"
},
{
    question: "What does LAN stand for?",
    options: ["Local Area Network", "Large Area Network", "Long Area Network", "Logical Area Network"],
    answer: "Local Area Network"
},
{
    question: "Which protocol is connection-oriented?",
    options: ["UDP", "TCP", "ICMP", "ARP"],
    answer: "TCP"
},
{
    question: "Which protocol is connectionless?",
    options: ["TCP", "UDP", "HTTP", "FTP"],
    answer: "UDP"
},
{
    question: "How many layers are there in the OSI model?",
    options: ["4", "5", "6", "7"],
    answer: "7"
},
{
    question: "Which protocol is used to test network connectivity?",
    options: ["SMTP", "FTP", "ICMP", "POP3"],
    answer: "ICMP"
},
{
    question: "Which command is commonly used to check connectivity?",
    options: ["copy", "ping", "mkdir", "move"],
    answer: "ping"
},
{
    question: "Which address uniquely identifies a network interface?",
    options: ["IP Address", "MAC Address", "Port Number", "Subnet Mask"],
    answer: "MAC Address"
},
{
    question: "Which layer is responsible for error detection using CRC?",
    options: ["Application", "Transport", "Data Link", "Presentation"],
    answer: "Data Link"
},
{
    question: "Which protocol is used to send emails?",
    options: ["SMTP", "POP3", "IMAP", "HTTP"],
    answer: "SMTP"
},
{
    question: "Which protocol is used to receive emails?",
    options: ["SMTP", "FTP", "POP3", "ARP"],
    answer: "POP3"
},
{
    question: "Which topology connects every device to every other device?",
    options: ["Star", "Bus", "Mesh", "Ring"],
    answer: "Mesh"
},
{
    question: "What is the default port number of HTTPS?",
    options: ["21", "25", "80", "443"],
    answer: "443"
},
{
    question: "Which device simply broadcasts incoming data to all ports?",
    options: ["Router", "Switch", "Hub", "Bridge"],
    answer: "Hub"
},
{
    question: "Which SQL command is used to remove a table?",
    options: ["DELETE", "DROP", "REMOVE", "CLEAR"],
    answer: "DROP"
},
{
    question: "Which SQL clause is used to filter records?",
    options: ["ORDER BY", "GROUP BY", "WHERE", "HAVING"],
    answer: "WHERE"
},
{
    question: "Which key uniquely identifies a record in a table?",
    options: ["Foreign Key", "Candidate Key", "Primary Key", "Composite Key"],
    answer: "Primary Key"
},
{
    question: "A foreign key is used to:",
    options: ["Store passwords", "Create relationships", "Sort records", "Delete records"],
    answer: "Create relationships"
},
{
    question: "Which SQL command is used to add new records?",
    options: ["UPDATE", "INSERT", "ALTER", "CREATE"],
    answer: "INSERT"
},
{
    question: "Which SQL command modifies existing records?",
    options: ["UPDATE", "INSERT", "MODIFY", "ALTER"],
    answer: "UPDATE"
},
{
    question: "Which SQL command removes specific records from a table?",
    options: ["DROP", "DELETE", "REMOVE", "TRUNCATE"],
    answer: "DELETE"
},
{
    question: "Which command removes all rows but keeps the table structure?",
    options: ["DELETE", "DROP", "TRUNCATE", "REMOVE"],
    answer: "TRUNCATE"
},
{
    question: "Which normal form removes partial dependency?",
    options: ["1NF", "2NF", "3NF", "BCNF"],
    answer: "2NF"
},
{
    question: "Which normal form removes transitive dependency?",
    options: ["1NF", "2NF", "3NF", "4NF"],
    answer: "3NF"
},
{
    question: "Which JOIN returns matching records from both tables?",
    options: ["LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "FULL JOIN"],
    answer: "INNER JOIN"
},
{
    question: "Which JOIN returns all records from the left table?",
    options: ["LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "CROSS JOIN"],
    answer: "LEFT JOIN"
},
{
    question: "Which aggregate function counts rows?",
    options: ["SUM()", "COUNT()", "AVG()", "MAX()"],
    answer: "COUNT()"
},
{
    question: "Which SQL clause groups rows with the same values?",
    options: ["ORDER BY", "GROUP BY", "WHERE", "LIMIT"],
    answer: "GROUP BY"
},
{
    question: "Which clause filters grouped records?",
    options: ["WHERE", "HAVING", "ORDER BY", "LIMIT"],
    answer: "HAVING"
},
{
    question: "Which command creates a new table?",
    options: ["ALTER", "CREATE", "INSERT", "UPDATE"],
    answer: "CREATE"
},
{
    question: "Which command changes the table structure?",
    options: ["ALTER", "UPDATE", "MODIFY", "CHANGE"],
    answer: "ALTER"
},
{
    question: "Which constraint prevents duplicate values?",
    options: ["PRIMARY KEY", "UNIQUE", "NOT NULL", "CHECK"],
    answer: "UNIQUE"
},
{
    question: "Which constraint prevents NULL values?",
    options: ["DEFAULT", "UNIQUE", "NOT NULL", "CHECK"],
    answer: "NOT NULL"
},
{
    question: "What does ACID stand for in databases?",
    options: [
        "Atomicity, Consistency, Isolation, Durability",
        "Accuracy, Consistency, Isolation, Data",
        "Atomicity, Connectivity, Integrity, Durability",
        "Association, Consistency, Isolation, Durability"
    ],
    answer: "Atomicity, Consistency, Isolation, Durability"
},
{
    question: "Which operating system scheduling algorithm follows First Come First Serve?",
    options: ["SJF", "FCFS", "Round Robin", "Priority"],
    answer: "FCFS"
},
{
    question: "Which scheduling algorithm gives each process a fixed time slice?",
    options: ["FCFS", "Round Robin", "SJF", "Priority"],
    answer: "Round Robin"
},
{
    question: "Which scheduling algorithm selects the process with the shortest burst time?",
    options: ["Priority", "FCFS", "Round Robin", "SJF"],
    answer: "SJF"
},
{
    question: "What is the primary purpose of an operating system?",
    options: [
        "Compile programs",
        "Manage computer resources",
        "Create databases",
        "Browse the internet"
    ],
    answer: "Manage computer resources"
},
{
    question: "Which memory is fastest?",
    options: ["RAM", "Hard Disk", "Cache", "SSD"],
    answer: "Cache"
},
{
    question: "Which memory is volatile?",
    options: ["ROM", "RAM", "SSD", "Hard Disk"],
    answer: "RAM"
},
{
    question: "Which memory retains data even after power is turned off?",
    options: ["RAM", "Cache", "ROM", "Register"],
    answer: "ROM"
},
{
    question: "A process is:",
    options: [
        "A program in execution",
        "A compiler",
        "A text file",
        "An operating system"
    ],
    answer: "A program in execution"
},
{
    question: "Which state comes after the Ready state when a process gets CPU time?",
    options: ["Waiting", "Running", "Terminated", "Blocked"],
    answer: "Running"
},
{
    question: "What is a deadlock?",
    options: [
        "A process executes quickly",
        "Two or more processes wait indefinitely for resources",
        "A process is deleted",
        "Memory becomes full"
    ],
    answer: "Two or more processes wait indefinitely for resources"
},
{
    question: "How many necessary conditions are required for deadlock?",
    options: ["2", "3", "4", "5"],
    answer: "4"
},
{
    question: "Which page replacement algorithm replaces the oldest page?",
    options: ["FIFO", "LRU", "Optimal", "Clock"],
    answer: "FIFO"
},
{
    question: "Which page replacement algorithm replaces the least recently used page?",
    options: ["FIFO", "LRU", "Optimal", "FCFS"],
    answer: "LRU"
},
{
    question: "Which technique allows multiple processes to use the CPU simultaneously?",
    options: [
        "Multiprogramming",
        "Formatting",
        "Compiling",
        "Booting"
    ],
    answer: "Multiprogramming"
},
{
    question: "What is context switching?",
    options: [
        "Changing programming language",
        "Switching CPU from one process to another",
        "Deleting a process",
        "Formatting memory"
    ],
    answer: "Switching CPU from one process to another"
},
{
    question: "Which scheduling algorithm may cause starvation?",
    options: ["Priority Scheduling", "Round Robin", "FCFS", "FIFO"],
    answer: "Priority Scheduling"
},
{
    question: "What is virtual memory?",
    options: [
        "Secondary storage used as an extension of RAM",
        "Cache memory",
        "ROM memory",
        "CPU registers"
    ],
    answer: "Secondary storage used as an extension of RAM"
},
{
    question: "Which system call creates a new process in Unix/Linux?",
    options: ["exec()", "fork()", "wait()", "exit()"],
    answer: "fork()"
},
{
    question: "Which system call terminates a process?",
    options: ["fork()", "exec()", "exit()", "wait()"],
    answer: "exit()"
},
{
    question: "Which scheduling algorithm generally provides the minimum average waiting time?",
    options: ["FCFS", "Round Robin", "SJF", "Priority"],
    answer: "SJF"
},
{
    question: "OOP stands for?",
    options: ["Object Oriented Programming", "Object Ordered Programming", "Operating Object Program", "Object Operation Process"],
    answer: "Object Oriented Programming"
},
{
    question: "Which of the following is not an OOP principle?",
    options: ["Encapsulation", "Inheritance", "Compilation", "Polymorphism"],
    answer: "Compilation"
},
{
    question: "A class is a:",
    options: ["Blueprint of an object", "Method", "Variable", "Package"],
    answer: "Blueprint of an object"
},
{
    question: "An object is:",
    options: ["Instance of a class", "Function", "Package", "Library"],
    answer: "Instance of a class"
},
{
    question: "Which keyword is used to create an object in Java?",
    options: ["class", "new", "create", "object"],
    answer: "new"
},
{
    question: "Which OOP concept hides implementation details?",
    options: ["Inheritance", "Abstraction", "Polymorphism", "Overloading"],
    answer: "Abstraction"
},
{
    question: "Which OOP concept binds data and methods together?",
    options: ["Inheritance", "Abstraction", "Encapsulation", "Polymorphism"],
    answer: "Encapsulation"
},
{
    question: "Which OOP concept allows one class to acquire properties of another?",
    options: ["Polymorphism", "Inheritance", "Abstraction", "Encapsulation"],
    answer: "Inheritance"
},
{
    question: "Which keyword is used for inheritance in Java?",
    options: ["implements", "extends", "inherits", "super"],
    answer: "extends"
},
{
    question: "Method Overloading occurs when:",
    options: [
        "Methods have same name but different parameters",
        "Methods have different names",
        "Methods belong to different classes",
        "Methods are private"
    ],
    answer: "Methods have same name but different parameters"
},
{
    question: "Method Overriding occurs when:",
    options: [
        "Subclass provides its own implementation",
        "Methods have different names",
        "Methods are static",
        "Constructor is changed"
    ],
    answer: "Subclass provides its own implementation"
},
{
    question: "Which keyword refers to the current object?",
    options: ["super", "this", "current", "self"],
    answer: "this"
},
{
    question: "Which keyword refers to the parent class object?",
    options: ["this", "super", "parent", "extends"],
    answer: "super"
},
{
    question: "Which method is called automatically when an object is created?",
    options: ["main()", "constructor", "start()", "run()"],
    answer: "constructor"
},
{
    question: "Which class cannot be inherited?",
    options: ["Abstract Class", "Final Class", "Interface", "Parent Class"],
    answer: "Final Class"
},
{
    question: "Which keyword prevents method overriding?",
    options: ["static", "private", "final", "protected"],
    answer: "final"
},
{
    question: "Which keyword belongs to the class rather than the object?",
    options: ["final", "static", "this", "super"],
    answer: "static"
},
{
    question: "Can Java support multiple inheritance using classes?",
    options: ["Yes", "No", "Only through interfaces", "Only in Java 8"],
    answer: "No"
},
{
    question: "Which keyword is used to define an interface?",
    options: ["class", "interface", "implements", "extends"],
    answer: "interface"
},
{
    question: "Which keyword is used by a class to inherit an interface?",
    options: ["extends", "implements", "inherits", "uses"],
    answer: "implements"
}

];