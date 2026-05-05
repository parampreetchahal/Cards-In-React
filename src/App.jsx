import React from 'react'
import Card from './components/Card'


const jobs = [
  {
    brandLogo: "https://imgs.search.brave.com/dwhLYFz1KzhhqwNNfr9z4CH7o0X-Wpm1MsnTaLa1TrE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/aWNvbnNjb3V0LmNv/bS9pY29uL2ZyZWUv/cG5nLTI1Ni9mcmVl/LWdvb2dsZS1sb2dv/LWljb24tc3ZnLWRv/d25sb2FkLXBuZy0y/NDc2NDc5LnBuZz9m/PXdlYnAmdz0xMjg",
    companyName: "Google",
    posted: "5 days ago",
    role: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    payPerHour: 80,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://static.wikia.nocookie.net/ipod/images/e/e9/Apple_Logo_Black_for_Infobox.png/revision/latest/scale-to-width-down/1000?cb=20250804045856",
    companyName: "Apple",
    posted: "3 days ago",
    role: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    payPerHour: 120,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/Z3dK0FGR-slM1PhVb81cPN2ad8wtipBh62Z76_innC4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/cG5nZ2FsbGVyeS5j/b20vd3AtY29udGVu/dC91cGxvYWRzL21l/dGEtbG9nby0wNC5w/bmc",
    companyName: "Meta",
    posted: "4 days ago",
    role: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    payPerHour: 95,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/_E1HH8tG9czj5Ch2yCcnj5NwBhWq3t5YyuVeaRMUWvI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNzMv/OTUzLzAwMC9zbWFs/bC9hbWF6b24tcGF5/LWxvZ28tZnJlZS1w/bmcucG5n",
    companyName: "Amazon",
    posted: "2 days ago",
    role: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    payPerHour: 110,
    location: "Pune, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/4bxSroLYVB62DxphXuphGlg1UMLboLduv3SHGZpsZ30/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/aWNvbnNjb3V0LmNv/bS9pY29uL2ZyZWUv/cG5nLTI1Ni9mcmVl/LW5ldGZsaXgtaWNv/bi1zdmctZG93bmxv/YWQtcG5nLTEzOTcz/MTA1LnBuZz9mPXdl/YnAmdz0xMjg",
    posted: "6 days ago",
    role: "Product Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    payPerHour: 130,
    location: "Delhi, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/IY6sX2z-2a56kuoR7Ns5eVFJp172yjnPdlOJCbjwJW0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/ZnJlZXBuZ2xvZ29z/LmNvbS91cGxvYWRz/L21pY3Jvc29mdC13/aW5kb3ctbG9nby1l/bWJsZW0tMC5wbmc",
    companyName: "Microsoft",
    posted: "1 day ago",
    role: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    payPerHour: 85,
    location: "Noida, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/IeFK_ih82fpd23jTnG3KxivMn5OxRdkOVOO3bDKs7XU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQvdGVz/bGEtbG9nby00ay1w/eHczYnVnNWZ4cm56/MHF0LmpwZw",
    companyName: "Tesla",
    posted: "7 days ago",
    role: "Embedded Systems Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    payPerHour: 105,
    location: "Chennai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/ko_Npgx7pnIgsi4dlrsIYT68XpByvxLZQ3-9orUJWlc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzAzLzAwLzQxLzE3/LzM2MF9GXzMwMDQx/MTcxOF9BVnhhYUFG/T1JVbXlXU2ZHakVU/NW9TRTRjanRnejJB/ei5qcGc",
    companyName: "Adobe",
    posted: "2 days ago",
    role: "UI Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    payPerHour: 90,
    location: "Gurgaon, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/FPBmsL8kHdGu-4qZQ70k0XcwVnNMsbKlrBHWdKcDsAs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuc2Vla2xvZ28u/Y29tL2xvZ28tcG5n/LzI5LzIvdWJlci1s/b2dvLXBuZ19zZWVr/bG9nby0yOTk2MzAu/cG5n",
    companyName: "Uber",
    posted: "5 days ago",
    role: "Data Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    payPerHour: 115,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/GUQBj1kVOQHy29SgKLqRG-eBP6ArgdbC40MDPTvhiVg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuc2Vla2xvZ28u/Y29tL2xvZ28tcG5n/LzI4LzEvYWlyYm5i/LWxvZ28tcG5nX3Nl/ZWtsb2dvLTI4NDkw/Ny5wbmc",
    companyName: "Airbnb",
    posted: "3 days ago",
    role: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    payPerHour: 100,
    location: "Remote, India"
  }
];



const App = () => {
  return (
    <div className='parent'>
      {jobs.map(function (elem, indx) {
        return <div key={indx}>
          <Card companyName={elem.companyName} brandLogo={elem.brandLogo} posted={elem.posted} role={elem.role} tag1={elem.tag1} tag2={elem.tag2} payPerHour={elem.payPerHour} location={elem.location} />
        </div>
      })}
    </div>
  )
}

export default App
