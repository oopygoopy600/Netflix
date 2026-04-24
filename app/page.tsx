export default function NetflixLogin() {
  return (
    
    <div 
      className="relative min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('https://assets.nflxext.com/ffe/siteui/vlv3/74d3738b-9ad0-4f04-a0c7-dc393f595991/web/PH-en-20241007-TRIFECTA-perspective_74d3738b-9ad0-4f04-a0c7-dc393f595991_large.jpg')" }}
    >
      
      <div className="absolute inset-0 bg-black/50"></div>

     
      <div className="relative z-10 p-8">
        <h1 className="text-red-600 text-4xl font-black tracking-tighter">NETFLIX</h1>
      </div>

      
      <div className="relative z-10 flex justify-center items-center">
        <div className="bg-black/75 p-16 rounded-md w-[450px] text-white">
          
          <h2 className="text-3xl font-bold mb-8">Sign In</h2>

 
          <form className="flex flex-col gap-4">
            <input 
              type="text" 
              placeholder="Email or mobile number"
              className="w-full p-4 bg-gray-900/50 border border-gray-500 rounded text-white focus:outline-none focus:ring-2 focus:ring-white"
            />
            
            <input 
              type="password" 
              placeholder="Password"
              className="w-full p-4 bg-gray-900/50 border border-gray-500 rounded text-white focus:outline-none focus:ring-2 focus:ring-white"
            />

            <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 mt-4 rounded transition">
              Sign In
            </button>
            
            <p className="text-center text-gray-400 cursor-pointer hover:underline text-sm">
              OR
            </p>
            
            <button className="bg-gray-500/30 hover:bg-gray-500/40 text-white font-bold py-3 rounded transition">
              Use a sign-in code
            </button>

            <p className="text-center hover:underline cursor-pointer">
              Forgot password?
            </p>
          </form>

         
          <div className="mt-12 space-y-4">
            <div className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4 cursor-pointer" id="remember" />
              <label htmlFor="remember" className="text-sm cursor-pointer">Remember me</label>
            </div>

            <p className="text-gray-400">
              New to Netflix? <span className="text-white font-bold cursor-pointer hover:underline">Sign up now.</span>
            </p>
            
            <p className="text-xs text-gray-400">
              This page is protected by Google reCAPTCHA. 
              <span className="text-blue-500 hover:underline cursor-pointer"> Learn more.</span>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}