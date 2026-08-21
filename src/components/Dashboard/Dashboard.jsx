import photo1 from "../../assets/tree.webp";
import pencil from "../../assets/pencil.jpg";

function Dashboard() {
  return (
    <div className="flex gap-10 px-10 mx-auto py-10">
      <div className="w-[40%] relative gap-5">
        <div>
          <img src={pencil} alt="pencilimg" className="w-142 h-70" />
          <div className=" py-2 px-2 border border-gray-500 shadow shadow-gray-400">
            <h3 className="font-bold py-2">My Name</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque
              sint veritatis dolores vitae dignissimos excepturi! Iste ipsa
              repudiandae quia aut?
            </p>
          </div>
        </div>

        <span className="absolute top-96 mt-3 right-0 h-0.5 w-full bg-gray-300"></span>

        <div className="mt-6 py-2 px-2 relative border border-gray-500 shadow shadow-gray-400">
          <h3 className="mb-5">Popular Posts</h3>
          <div className="space-y-5">
            <div className="relative flex gap-3 hover:bg-gray-300 px-1 py-1">
              <img src={pencil} alt="post1" className="w-15" />
              <div>
                <h3>Lorem</h3>
                <p>Lorem ipsum dolor sit.</p>
                <span className="absolute top-13 mt-3 right-0 h-0.5 w-full bg-gray-300"></span>
              </div>
            </div>
            <div className="relative flex gap-3 hover:bg-gray-300 px-1 py-1">
              <img src={pencil} alt="post1" className="w-15" />
              <div>
                <h3>Lorem</h3>
                <p>Lorem ipsum dolor sit.</p>
                <span className="absolute top-13 mt-3 right-0 h-0.5 w-full bg-gray-300"></span>
              </div>
            </div>
            <div className="relative flex gap-3 hover:bg-gray-300 px-1 py-1">
              <img src={pencil} alt="post1" className="w-15" />
              <div>
                <h3>Lorem</h3>
                <p>Lorem ipsum dolor sit.</p>
                <span className="absolute top-13 mt-3 right-0 h-0.5 w-full bg-gray-300"></span>
              </div>
            </div>
            <div className="flex gap-3 hover:bg-gray-300 px-1 py-1">
              <img src={pencil} alt="post1" className="w-15" />
              <div>
                <h3>Lorem</h3>
                <p>Lorem ipsum dolor sit.</p>
              </div>
            </div>
          </div>
        </div>

        <span className="absolute top- mt-3 right-0 h-0.5 w-full bg-gray-300"></span>

        <div className="mt-6 py-2 px-2 border border-gray-500 shadow shadow-gray-400">
          <h3 className="mb-5">TAGS</h3>
          <div className="space-y-2">
            <div className="flex gap-2">
              <h3 className="bg-black text-white px-1">lorem</h3>
              <h3 className="bg-black text-white px-1">Lorem, ipsum.</h3>
              <h3 className="bg-black text-white px-1">ipsum</h3>
              <h3 className="bg-black text-white px-1">Lorem, ipsum dolor.</h3>
              <h3 className="bg-black text-white px-1">ipsum dolor</h3>
            </div>
            <div className="flex gap-2">
              <h3 className="bg-black text-white px-1">
                Lorem ipsum dolor sit.
              </h3>
              <h3 className="bg-black text-white px-1">Lorem, ipsum.</h3>
              <h3 className="bg-black text-white px-1">
                Lorem ipsum dolor sit amet.
              </h3>
            </div>
          </div>
        </div>
      </div>

      <div className="w-[60%]">
        <img src={photo1} alt="treeimg" className="w-220 h-150" />
        <div className="px-2 py-4 border border-gray-500 shadow-xl shadow-gray-500">
          <h2 className="font-bold text-xl">TITLE HEADING</h2>
          <p className="pb-3 pt-1">Title description. April 7, 2026 </p>
          <p className="pb-3">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Non animi
            sunt maiores culpa accusamus deleniti laborum facilis sed ut,
            debitis qui at natus hic pariatur tempore expedita iste maxime earum
            vitae ab. Dolor nam autem doloremque natus aperiam architecto
            corrupti!
          </p>
          <div className="flex justify-between px-2">
            <p className="border-2 px-2 py-1 border-gray-400 shadow shadow-gray-500">
              Read More<i className="fa-solid fa-square-caret-down px-2"></i>
            </p>
            <p className="border-2 px-2 py-1 border-gray-400 shadow shadow-gray-500">
              Comments<i className="fa-solid fa-reply px-2"></i>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
