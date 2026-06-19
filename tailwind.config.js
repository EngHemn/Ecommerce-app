module.exports = {
    content: [
        "./app/**/*.{js,jsx,ts,tsx}",
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: "#1A1A1A",
                    main: "#1A1A1A",
                },
                secondary: {
                    DEFAULT: "#0056B3",
                    main: "#0056B3",
                },
                success: "#0C9409",
                error: "#ED1010",
                warning: "#FFB100",
                accent: {
                    pink: "#F2A7BC",
                    green: "#A7D8B0",
                    orange: "#F4BE8A",
                    purple: "#C9A7F2",
                },
                gray: {
                    100: "#F5F5F5",
                    200: "#EEEEEE",
                    300: "#E0E0E0",
                    400: "#BDBDBD",
                    500: "#9E9E9E",
                    700: "#616161",
                    800: "#424242",
                    900: "#212121",
                },
            },
            borderRadius: {
                card: "16px",
            },
        },
    },
    plugins: [],
};
