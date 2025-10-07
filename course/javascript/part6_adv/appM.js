// Module import file, most of times we use Module import.

//default import

import multiply from "./mapOperationsM";

console.log(multiply(2,4));

//named import
import {add, subtract} from "mapOperationsM.js";

console.log(add(2,4));