import { useState } from "react";

const ToggleButton = () => {

  const [isOn, setIsOn] = useState(true)

  const toggle = () => {
    setIsOn (!isOn)
  }

  return (
    <>
    <p>The button is {isOn? "ON" : "OFF"}</p>
    <button onClick={toggle} style={{cursor: 'pointer'}}>{isOn? "Turn OFF" : "Turn ON"}</button>
    </>
  )
}

export default ToggleButton;