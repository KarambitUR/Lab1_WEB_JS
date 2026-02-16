function degreesToRadians(degrees) {
    return degrees * (Math.PI / 180);
}

function radiansToDegrees(radians) {
    return radians * (180 / Math.PI);
}

function round(value) {
    return Math.round(value * 10000) / 10000;
}

function printResult(a, b, c, alpha, beta) {
    console.log("=== Результат ===");
    console.log("a (катет)      =", round(a));
    console.log("b (катет)      =", round(b));
    console.log("c (гіпотенуза) =", round(c));
    console.log("alpha (кут навпроти a) =", round(alpha), "°");
    console.log("beta  (кут навпроти b) =", round(beta), "°");
}

console.log("============================================================");
console.log("  Функція triangle(value1, type1, value2, type2)");
console.log("  Розв'язує прямокутний трикутник за двома відомими елементами.");
console.log("============================================================");
console.log("");
console.log("Допустимі 'типи' (type):");
console.log("  'leg'            — катет");
console.log("  'hypotenuse'     — гіпотенуза");
console.log("  'adjacent angle' — прилеглий до катета кут");
console.log("  'opposite angle' — протилежний до катета кут");
console.log("  'angle'          — один з двох гострих кутів (коли задана гіпотенуза)");
console.log("");
console.log("Кути задаються у ГРАДУСАХ.");
console.log("");
console.log("Приклади:");
console.log("  triangle(3, 'leg', 4, 'leg')");
console.log("  triangle(4, 'leg', 8, 'hypotenuse')");
console.log("  triangle(5, 'hypotenuse', 45, 'angle')");
console.log("  triangle(30, 'adjacent angle', 5, 'leg')");
console.log("  triangle(60, 'opposite angle', 7, 'leg')");
console.log("============================================================");

const VALID_TYPES = ["leg", "hypotenuse", "adjacent angle", "opposite angle", "angle"];

function triangle(value1, type1, value2, type2) {

    if (!VALID_TYPES.includes(type1) || !VALID_TYPES.includes(type2)) {
        console.log("Помилка: невідомий тип аргумента. Будь ласка, перечитайте інструкцію вище.");
        return "failed";
    }

    let v1 = value1, t1 = type1, v2 = value2, t2 = type2;

    function pairKey(a, b) { return a + " + " + b; }

    if (typeof v1 !== "number" || typeof v2 !== "number" || isNaN(v1) || isNaN(v2)) {
        return "Помилка: значення повинні бути числами.";
    }
    if (v1 <= 0 || v2 <= 0) {
        return "Помилка: значення повинні бути додатніми (> 0).";
    }

    function isAngleType(t) {
        return t === "adjacent angle" || t === "opposite angle" || t === "angle";
    }
    if (isAngleType(t1) && (v1 >= 90 || v1 <= 0)) {
        return "Помилка: кут повинен бути гострим (від 0° до 90°, не включно).";
    }
    if (isAngleType(t2) && (v2 >= 90 || v2 <= 0)) {
        return "Помилка: кут повинен бути гострим (від 0° до 90°, не включно).";
    }

    let a, b, c, alpha, beta;

    function solve(val1, tp1, val2, tp2) {

        if (tp1 === "leg" && tp2 === "leg") {
            a = val1;
            b = val2;
            c = Math.sqrt(a * a + b * b);
            alpha = radiansToDegrees(Math.atan(a / b));
            beta = radiansToDegrees(Math.atan(b / a));
            return true;
        }

        if (tp1 === "leg" && tp2 === "hypotenuse") {
            if (val1 >= val2) {
                return "Помилка: катет повинен бути менше за гіпотенузу.";
            }
            a = val1;
            c = val2;
            b = Math.sqrt(c * c - a * a);
            alpha = radiansToDegrees(Math.asin(a / c));
            beta = 90 - alpha;
            return true;
        }

        if (tp1 === "leg" && tp2 === "adjacent angle") {
            a = val1;
            beta = val2;
            alpha = 90 - beta;
            b = a * Math.tan(degreesToRadians(beta));
            c = a / Math.cos(degreesToRadians(beta));
            return true;
        }

        if (tp1 === "leg" && tp2 === "opposite angle") {
            a = val1;
            alpha = val2;
            beta = 90 - alpha;
            c = a / Math.sin(degreesToRadians(alpha));
            b = a / Math.tan(degreesToRadians(alpha));
            return true;
        }

        if (tp1 === "hypotenuse" && tp2 === "angle") {
            c = val1;
            alpha = val2;
            beta = 90 - alpha;
            a = c * Math.sin(degreesToRadians(alpha));
            b = c * Math.cos(degreesToRadians(alpha));
            return true;
        }

        if (tp1 === "hypotenuse" && tp2 === "adjacent angle") {
            c = val1;
            alpha = val2;
            beta = 90 - alpha;
            b = c * Math.cos(degreesToRadians(alpha));
            a = c * Math.sin(degreesToRadians(alpha));
            return true;
        }

        if (tp1 === "hypotenuse" && tp2 === "opposite angle") {
            c = val1;
            alpha = val2;
            beta = 90 - alpha;
            a = c * Math.sin(degreesToRadians(alpha));
            b = c * Math.cos(degreesToRadians(alpha));
            return true;
        }

        return null;
    }

    let result = solve(v1, t1, v2, t2);

    if (result === null) {
        result = solve(v2, t2, v1, t1);
    }

    if (result === null) {
        console.log("Помилка: несумісна пара типів (" + t1 + " + " + t2 + "). Будь ласка, перечитайте інструкцію.");
        return "failed";
    }

    if (typeof result === "string") {
        return result;
    }

    printResult(a, b, c, alpha, beta);
    return "success";
}