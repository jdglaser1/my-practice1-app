import ChildComponent from "./Components/ChildComponent";
import ChildSender from "./Components/ChildSender";
import LoginForm from "./Components/LoginForm";
import ParentComponent from "./Components/ParentComponent";
import ParentWithCallback from "./Components/ParentWithCallback";
import Product from "./Components/Product";
import ProductList from "./Components/ProductList"

export default function Home() {
  return (
    <div>
      {/* This is where you enter the components 
      <Product name="Product 1" price="2.99"/>
      <Product name="Product 2" price="5.99"/>
      <br/>
      <p>______________________________</p>
      <ProductList/>
      
      <ChildComponent/>
      
      <ParentComponent/>
      <ParentWithCallback/> */}
      <LoginForm/>

    </div>
  );
}
