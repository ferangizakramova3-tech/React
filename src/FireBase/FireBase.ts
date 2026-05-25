import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"
import { getAnalytics } from "firebase/analytics"
import { getDatabase } from "firebase/database";
import { getAuth} from "firebase/auth"
const firebaseConfig = {
  apiKey: "AIzaSyCHVeflRjs7xEeEyxMGnTmpubN7A65x6i0",
  authDomain: "onlinemagazin-64762.firebaseapp.com",
  projectId: "onlinemagazin-64762",
  storageBucket: "onlinemagazin-64762.firebasestorage.app",
  databaseURL: "https://onlinemagazin-64762-default-rtdb.firebaseio.com",
  messagingSenderId: "329405076900",
  appId: "1:329405076900:web:0caa2433b38b88c0271d31",
  measurementId: "G-GF77BL94WL"
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)
export const analytics = getAnalytics(app)
export const auth=getAuth(app)
export default app
export const realDatebase = getDatabase(app)