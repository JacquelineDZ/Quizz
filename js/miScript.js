const ap1 = Vue.createApp({
    data() {
        return {
            titulo: '¿Qué Carro Eres?',
            subtitulo: '"Descubre qué carro eres según tu personalidad"'
        }
    }
});

const ap2 = Vue.createApp({
    data() {
        return {
            numPregunta: 0,
            mostrarResultado: false,
            mostrarIngresado: true,
            nombrePersona: '',
            nombreIngresado: false,
            resultado: {},
            

            puntos: {
                mustang: 0,
                wrangler: 0,
                tesla: 0,
                ferrari: 0,
                cruiser: 0,
                mini: 0,
                rolls: 0
            },

            preguntas: [
                {
                    texto: '¿Qué plan prefieres para un fin de semana libre?',
                    opciones: [
                        { txt: 'Carretera costera', valor: 'mustang' },
                        { txt: 'Aventura en el campo', valor: 'wrangler' },
                        { txt: 'Tecnología en casa', valor: 'tesla' }
                    ]
                },
                {
                    texto:'¿Qué música te describe mejor?',
                    opciones:[
                        { txt:'Jazz clásico o rock de los 70', valor:'mustang' },
                        { txt:'Música tribal o indie alternativo', valor:'wrangler' },
                        { txt:'Electrónica o lo último en pop', valor:'tesla' }
                    ]
                },
                {
                    texto:'¿Qué sensación buscas al conducir?',
                    opciones:[
                        {txt: 'Adrenalina y velocidad extrema', valor: 'ferrari'},
                        {txt:'Seguridad en cualquier terreno', valor:'cruiser'},
                        {txt:'Agilidad y estilo urbano', valor:'mini'},
                        {txt:'Confort y lujo absoluto', valor:'rolls'}
                    ]

                },
                {
                    texto:'Elige tu escenario ideal:',
                    opciones:[
                        {txt:'Pista de carreras a 300 km/h', valor:'ferrari' },
                        {txt:'Camino de montaña rocoso', valor:'cruiser' },
                        {txt:'Calles estrechas de la ciudad', valor:'mini' },
                        {txt:'Todos volteando a verte', valor:'rolls'}
                    ]
                },

            ],

            perfiles: {
                mustang: { nombre: 'Ford Mustang', desc: 'Amante del estilo atemporal y la historia.', img:'./assets/images/Ford Mustang 1967.JPG'},
                wrangler: { nombre: 'Jeep Wrangler', desc: 'Le gusta explorar sin caminos.', img:'./assets/images/Jeep Wrangler.JPG'},
                tesla: { nombre: 'Tesla Model 3', desc: 'Tecnológico, ecológico y eficiente.', img:'./assets/images/Tesla Model 3.JPG' },
                ferrari: { nombre: 'Ferrari', desc: 'Adrenalina, velocidad y exclusividad.', img:'./assets/images/Ferrari Daytona SP3.JPG' },
                cruiser: { nombre: 'Toyota Land Cruiser', desc: 'Seguro, resistente y versátil.', img:'./assets/images/Toyota Land Cruiser.JPG' },
                mini: { nombre: 'Mini Cooper', desc: 'Compacto, divertido y con personalidad.', img:'./assets/images/Mini Cooper.JPG' },
                rolls: { nombre: 'Rolls-Royce', desc: 'Disfruta del lujo y el confort extremo.', img:'./assets/images/Rolls-Royce Phantom.JPG' }
            }
        }
    },

    methods: {
        responder(valor) {
            this.puntos[valor]++;
            this.numPregunta++;
              if (this.numPregunta >= this.preguntas.length) {
            this.mostrarFinal();
        }
        },

        mostrarFinal() {
            let ganador = '';
            let puntosMaximo = 0;

            for (let tipo in this.puntos) {
                if (this.puntos[tipo] > puntosMaximo) {
                    puntosMaximo = this.puntos[tipo];
                    ganador = tipo;
                }
            }

            this.resultado = this.perfiles[ganador];
            this.mostrarResultado = true;
        },

        reiniciar() {
            this.numPregunta = 0;
            this.mostrarResultado = false;
            this.nombrePersona='';
            this.nombreIngresado = false;

            for (let tipo in this.puntos) {
                this.puntos[tipo] = 0;
            }
        },
        iniciarQuiz() {
              if (this.nombrePersona) {
              this.nombreIngresado = true;
    }
          },
    
        }
});
