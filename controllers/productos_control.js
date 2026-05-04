// Por ahora usamos una variable local para cumplir con la Fase 1
let productos = [
    { id: 1, nombre: "Producto Base A", categoria: "General" },
    { id: 2, nombre: "Producto Base B", categoria: "General" }
];

class ProductController {
    // Método para listar (GET)
    listar(req, res) {
        // Esto envía los datos a la vista 'index'
        res.render('index', { 
            title: 'Panel de Control del Proyecto',
            lista: productos 
        });
    }

    // Aquí irán los métodos para crear, editar y eliminar después
}

module.exports = new ProductController();