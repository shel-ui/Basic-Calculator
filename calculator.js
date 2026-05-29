const display = document.getElementById('display');

        function appendToDisplay(input) {
            display.value += input;
        }

        function calculate() {
            display.value = eval(display.value);
        }

        function clearDisplay() {
            display.value = " ";
        }

        function clearOneDigit() {
            const robin = display.value;

            if (robin === "" || robin.length === 1) {
                return;
            }

            const newRobin = robin.slice(0, -1);
            display.value = newRobin;
        }