import { useState } from "react";


import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <body className="h-screen bg-[url('https://images.unsplash.com/photo-1672009190560-12e7bade8d09?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTZ8fGdyYWRpZW50JTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D')] bg-cover bg-center">
        <section>
          <div>
            <nav className="h-15  flex justify-between items-center text-white mt-4">
              <h1 className="m-10 text-2xl"> Nanda kishore</h1>
              <ul className="flex">
                <li className="m-5 text-sm"> Alvoes One</li>
                <li className="m-5 text-sm">Science</li>
                <li className="m-5 text-sm">Podcast</li>
                <li className="m-5 text-sm">Contact</li>
              </ul>

              <button
                type="button"
                className="mr-10 text-black font-bold bg-white rounded-xl p-2 text-sm"
              >
                Pre-Order Now
              </button>
            </nav>

            <section className="flex  items-center flex-col justify-center h-[calc(100vh-60px)] text-center">
              <h1 className="text-white text-5xl w-[650px]">
                Listen to your breath and shift your state in real time.
              </h1>
               <br />
              <p className=" text-white/60 text-center w-[600px]">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Esse
                iusto atque perferendis nam at dolore dignissimos illum soluta
                recusandae rem facilis consequuntur, veritatis cupiditate fuga
                sed.
              </p>
       
              <img className= "h-70 w-45"src="/oogy.png"></img>
            </section>
          </div>
        </section>

        <section className=" h-1000 bg-black">

        </section>
      </body>
    </>
  );
}

export default App;
