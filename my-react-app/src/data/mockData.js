export const contacts = [
    {
        id: 1,
        name: "John Doe",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
        lastMessage: "Hey, how are you?",
        time: "10:30 AM",
        unread: 2,
    },
    {
        id: 2,
        name: "Jane Smith",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jane",
        lastMessage: "Can we meet tomorrow?",
        time: "09:15 AM",
        unread: 0,
    },
    {
        id: 3,
        name: "Alice Johnson",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice",
        lastMessage: "The project looks great!",
        time: "Yesterday",
        unread: 1,
    },
    {
        id: 4,
        name: "Bob Brown",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob",
        lastMessage: "Thanks for the help.",
        time: "Yesterday",
        unread: 0,
    },
];

export const initialMessages = {
    1: [
        { id: 1, text: "Hi John!", sender: "me", time: "10:28 AM" },
        { id: 2, text: "Hey, how are you?", sender: "them", time: "10:30 AM" },
    ],
    2: [
        { id: 1, text: "Are we still on for the meeting?", sender: "me", time: "09:00 AM" },
        { id: 2, text: "Can we meet tomorrow?", sender: "them", time: "09:15 AM" },
    ],
    3: [
        { id: 1, text: "I finished the design.", sender: "them", time: "Yesterday" },
        { id: 2, text: "The project looks great!", sender: "them", time: "Yesterday" },
    ],
    4: [
        { id: 1, text: "Here are the files.", sender: "me", time: "Yesterday" },
        { id: 2, text: "Thanks for the help.", sender: "them", time: "Yesterday" },
    ],
};
