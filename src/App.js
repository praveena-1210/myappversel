import { BrowserRouter, Route, Routes } from "react-router-dom"
import Reg from "./Reg"


function App()
{
    return(
        <>
        <h2>Iam App</h2>
           <BrowserRouter>
              <Routes>
                  <Route path="/reg" element={<Reg/>}/>
                  <Route path="/h" element={<homepage />}/>
              </Routes>
           </BrowserRouter>
        </>
    )
}
export default App   