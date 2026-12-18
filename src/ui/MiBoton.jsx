const variantes = {

    primary: "text-primary-500 border-primary-500 hover:bg-primary-500",
    secondary: "text-secondary-500 border-secondary-500 hover:bg-secondary-500", 
    quiet: "text-quiet-500 border-quiet-500 hover:bg-quiet-500", 
    success: "text-success-500 border-success-500 hover:bg-success-500", 
    warning: "text-warning-500 border-warning-500 hover:bg-warning-500", 
    error: "text-error-500 border-error-500 hover:bg-error-500",
};

const tallas = {

    xs: "text-xs px-2 py-1.5", 
    s: "text-sm px-3 py-2.0",
    m: "text-md px-4 py-2.5",
    l: "text-lg px-5 py-3.0",
    xl: "text-xl px-6 py-3.5",
};

function MiBoton( {children = "Boton JSX", variant = "primary", size = "xl", onClick} ){

    return (
        <button
            type="button"
            onClick={onClick}
            className={`w-fit cursor-pointer border bg-white font-medium leading-5 rounded-card ${variantes[variant]} ${tallas[size]}`}>
            {children}
        </button>
        
    );
}

export default MiBoton