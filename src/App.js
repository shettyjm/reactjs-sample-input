import React, { useState } from 'react';

import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";


function App() {
        const [phone, setPhone] = useState("");
    return (
        // <div>
        //     <h1>Welcome to My React App</h1>
        //     <ExampleComponent />
        // </div>

         <div style={{ margin: 40 }}>
      <h2>Phone Input Example</h2>
      <PhoneInput
        country={"us"}
        value={phone}
        onChange={setPhone}
        inputStyle={{ width: "300px" }}
      />
      <div style={{ marginTop: 20 }}>
        <strong>Value:</strong> {phone}
      </div>
    </div>
    );
}

export default App;