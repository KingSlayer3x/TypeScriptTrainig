import { useState } from "react"
// import { Greeting } from "./Greeting"
// import { Welcome } from "./Welcome"
import { UserCard } from "./userCard"

export default function App(){
  const [title] = useState<string>("React + TypeScript")
  return(
    <main style={{fontFamily: "system-ui, sans-serif", padding: 24}}>
      <h1>{title}</h1>
      {/* <Greeting name="Alex" />
      <Welcome name="Sam" /> */}
      <UserCard name = "Ali" />
    </main>
  )
}