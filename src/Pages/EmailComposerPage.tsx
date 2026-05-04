import {  useState } from "react";

function EmailComposerPage(){

    const [to,setTo]=useState("");
    const [subject,setSubject]=useState("");
    const [message,setMessage]=useState("");
    const [priority,setPriority]=useState<"High" | "Medium" | "Low">("Medium");
    const [isSent,setIsSent]=useState(false);
    const [error,setError]=useState<string|null>(null);

    function handleSend(){
       fetch("http://localhost:3001/emails", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    to,
    subject,
    message,
    priority,
  }),
})
  .then((response) => response.json())
  .then((data) => {
    console.log(data);

    setError(null);
    setIsSent(true);

    setTo("");
    setSubject("");
    setMessage("");
    setPriority("Medium");
  });
    }

    return(
<div>
        <input type="text" value={to} onChange={(e)=>setTo(e.target.value)} />
        <input type="text" value={subject} onChange={(e)=>setSubject(e.target.value)}/>
        <textarea value={message} onChange={(e)=>setMessage(e.target.value)}></textarea>
        <select value={priority} onChange={(e)=>setPriority(e.target.value as "High" | "Medium" | "Low")}>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
        </select>

        <button onClick={handleSend}>Send</button>
        {error && <p>{error}</p>}
        {isSent && <p>Email sent Successfully</p>}

        </div>

    );
}
export default EmailComposerPage;