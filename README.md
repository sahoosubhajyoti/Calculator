# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
## Features
  **1.0**
1.we can add,multiply,divide,modulo,subtract not only on two operator even more just like 2+2+3+4-2 
2.we have a simple input field with initialize with "0"


## Think in component 
we made a button component because we cant repeat button element every time as u can see 
but buttons have different working like we have to check wheather it have press number or operators so from parent component i passed the function to child  according to that it will call function.

i used four usestates for this 
const [input,setInput] = useState(0);
const [operandA,setOperandA] = useState(0);
const [operandB,setOperandB] = useState(0);
const [operator,setOperator] = useState('');

input is changed when ever the someone pressing number button 
and it was painted right there 
