export const quizQuestions = [
  {
    question: "Which OSI layer is responsible for routing and forwarding IP packets?",
    options: ["Physical Layer", "Data Link Layer", "Network Layer", "Transport Layer"],
    answer: "Network Layer",
    explanation: "The Network Layer (Layer 3) is responsible for logical addressing, routing, and path determination for IP packets across networks."
  },
  {
    question: "What is the primary purpose of the TCP three-way handshake?",
    options: ["To negotiate the data transfer rate", "To synchronize sequence numbers and establish a connection", "To encrypt the data before transmission", "To choose between UDP and TCP"],
    answer: "To synchronize sequence numbers and establish a connection",
    explanation: "The three-way handshake (SYN, SYN-ACK, ACK) ensures both the client and server are ready to communicate and agree on initial sequence numbers."
  },
  {
    question: "Which of these is a characteristic of UDP?",
    options: ["Connection-oriented", "Guaranteed delivery", "Low overhead", "Flow control"],
    answer: "Low overhead",
    explanation: "UDP is a connectionless protocol with minimal overhead, making it fast but unreliable. It does not provide guaranteed delivery or flow control."
  },
  {
    question: "In the context of error control, what does CRC stand for?",
    options: ["Cyclic Redundancy Check", "Common Redundancy Check", "Code Repetition Check", "Cyclic Repetition Code"],
    answer: "Cyclic Redundancy Check",
    explanation: "CRC is a powerful error-detecting code used in digital networks and storage devices to detect accidental changes to raw data."
  },
  {
    question: "A device that operates at the Data Link layer is a...",
    options: ["Hub", "Router", "Switch", "Repeater"],
    answer: "Switch",
    explanation: "A Switch operates at Layer 2 (Data Link Layer). It uses MAC addresses to forward data to specific devices on a LAN. Routers operate at Layer 3, while Hubs and Repeaters operate at Layer 1."
  }
];
