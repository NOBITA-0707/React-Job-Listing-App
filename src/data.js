const jobs = [
  {
    id: 1,
    company: "Google",
   logo: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    role: "React Developer",
    type1: "Part-Time",
    type2: "Senior Level",
    amount: "$100/hr",
    location: "Delhi, India"
  },
  {
    id: 2,
    company: "Microsoft",
    logo: "https://tse2.mm.bing.net/th/id/OIP.X1YBmPpnWLFNC2HDMqEo9gAAAA?r=0&pid=ImgDet&w=158&h=158&c=7&dpr=2&o=7&rm=3",
    date: "2 Days Ago",
    role: "Frontend Developer",
    type1: "Full-Time",
    type2: "Fresher",
    amount: "$80/hr",
    location: "Bangalore, India"
  },
  {
    id: 3,
    company: "Amazon",
    logo: "data:image/webp;base64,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",
    date: "1 Day Ago",
    role: "Backend Developer",
    type1: "Remote",
    type2: "Mid Level",
    amount: "$90/hr",
    location: "Hyderabad, India"
  },
  {
    id: 4,
    company: "Adobe",
    logo: "data:image/webp;base64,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",
    date: "3 Days Ago",
    role: "UI/UX Designer",
    type1: "Full-Time",
    type2: "Senior Level",
    amount: "$75/hr",
    location: "Mumbai, India"
  },
  {
    id: 5,
    company: "Netflix",
    logo: "https://th.bing.com/th/id/OIP.Of2MrfKXGN1chuR1adiytQHaHa?w=178&h=180&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3",
    date: "Today",
    role: "Software Engineer",
    type1: "Part-Time",
    type2: "Mid Level",
    amount: "$110/hr",
    location: "Pune, India"
  },
  
];

export default jobs;