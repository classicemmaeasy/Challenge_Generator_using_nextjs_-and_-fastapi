// import {ClerkProvider} from "@clerk/clerk-react"
// import BrowserRouter from "react-router-dom"

// // Import your Publishable Key
// const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

// if (!PUBLISHABLE_KEY) {
//   throw new Error('Missing Publishable Key')
// }

// export default function ClerkProviderWithRoutes({children}){
//     return(
//         <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
//          <BrowserRouter>{children}</BrowserRouter>
//         </ClerkProvider>
//     )
// }


import { ClerkProvider } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom"; 

const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

export default function ClerkProviderWithRoutes({ children }) {
  const navigate = useNavigate();

  return (
    <ClerkProvider 
      publishableKey={publishableKey} 
      routerPush={(to) => navigate(to)}
      routerReplace={(to) => navigate(to, { replace: true })}
    >
      {children}
    </ClerkProvider>
  );
}
