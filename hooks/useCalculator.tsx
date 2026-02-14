import { useEffect, useRef, useState } from "react";

enum Operator {
  add = "+",
  subtract = "-",
  multiply = "x",
  divide = "/",
}

export const useCalculator = () => {
  const [formula, setFormula] = useState("0");

  const [number, setNumber] = useState("0");
  const [prevNumber, setPrevNumber] = useState("0");

  const lastOperation = useRef<Operator| undefined>(undefined);

  useEffect(()=> {
    if (lastOperation.current) {
      const firstFormulaPart = formula.split(' ').at(0);
      setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`);
    }else {
      setFormula(number);
    }
  }, [number])


  useEffect(() => {
    const subResult = calculateResult();

    setPrevNumber(`${subResult}`);
    }, [formula]);

  const clear = ()=> {
    setNumber('0');
    setPrevNumber('0');
    setFormula('0');

    lastOperation.current = undefined;
  }

  const toggleSign = () => {
    if (number.includes('-')) {
      return setNumber(number.replace('-', ''))
    }
    setNumber('-' + number);
  }

  const deleteLast = () => {
    let currentSign = '';
    let temporalNumber = number;

    if (number.includes('-') ) {
      currentSign = '-';
      temporalNumber = number.substring(1);
    }
    if (temporalNumber.length > 1) {
      return setNumber(currentSign + temporalNumber.slice(0, -1));
    }
    setNumber('0');
  }

  const setLastNumber = () => {
    calResult();
    if (number.endsWith('.')){
      setPrevNumber(number.slice(0, -1));
    }

    setPrevNumber(number);
    setNumber('0');
  }

  const divideOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.divide;
  }
  const multiplyOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.multiply;
  }
  const addOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.add;
  }
  const subtractOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.subtract;
  }

  const calculateResult = () => {
    const [firstValue, operator, secondValue ] = formula.split(' ');

    const num1 = Number(firstValue);
    const num2 = Number(secondValue);

    if (isNaN(num2)) return num1;

    switch (operator) {
      case Operator.add:
        return num1 + num2;

      case Operator.subtract:
        return num1 - num2;

      case Operator.multiply:
        return num1 * num2;

      case Operator.divide:
        return num1 / num2;

      default:
        throw new Error(`Operator ${operator} is not supported`);
    }
  }

  const calResult = () => {
    const result = calculateResult();
    setFormula(`${result}`);

    lastOperation.current = undefined;
    setPrevNumber('0');
  }

  const buildNumber = (numberString: string) => {
    //verificar punto decimal
    if (number.includes(".") && numberString === ".") return;
    if (number.startsWith("0") || number.startsWith("-0")) {
      if (numberString === ".") {
        return setNumber(number + numberString);
      }
      //evalua si es otro cero y no hay punto decimal
      if (numberString === "0" && number.includes(".")) {
        return setNumber(number + numberString);
      }
      //evalua si es diferente de cero, no hay punto y es el primer numero
      if (numberString !== "0" && !number.includes(".")) {
        return setNumber(numberString);
      }
      //evitar el 000.000
      if (numberString === "0" && !number.includes(".")) {
        return;
      }
      // return setNumber(number + numberString);
    }

    setNumber(number + numberString);
  };

  return {
    formula,
    number,
    prevNumber,

    //methods
    buildNumber,
    clear,
    toggleSign,
    deleteLast,
    divideOperation,
    multiplyOperation,
    addOperation,
    subtractOperation,
    calculateResult,
    calResult,
  };
};
