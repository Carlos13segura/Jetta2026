import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface VWModel {
    name: string;
    type: string;
    image: string;
    description: string;
    acceleration: string;
}

@Component({
    selector: 'app-models-carousel',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './models-carousel.component.html',
    styleUrl: './models-carousel.component.scss'
})
export class ModelsCarouselComponent {
    models: VWModel[] = [
        {
            name: 'Teramont',
            type: 'SUV de Lujo',
            image: 'https://assets.volkswagen.com/is/image/volkswagenag/vw-teramont-trendline-24-11?Zml0PWNyb3AlMkMxJndpZD0xMjAwJmhlaT0xMjAwJmZtdD1qcGVnJnFsdD03OSZiZmM9b2ZmJmYyYWU=',
            description: 'El espacio premium para toda la familia.',
            acceleration: '6.5s 0-100km/h'
        },
        {
            name: 'Taos',
            type: 'SUV Compacto',
            image: 'https://assets.volkswagen.com/is/image/volkswagenag/vw-taos-22-11?Zml0PWNyb3AlMkMxJndpZD04MDAmaGVpPTgwMCZmbXQ9anBlZyZxbHQ9NzkmYWI1MQ==',
            description: 'Potencia turbo y tecnología IQ.Drive.',
            acceleration: '7.8s 0-100km/h'
        },
        {
            name: 'Tiguan',
            type: 'SUV Versátil',
            image: 'https://assets.volkswagen.com/is/image/volkswagenag/vw-tiguan-trendline-plus-22-11?Zml0PWNyb3AlMkMxJndpZD0xMjAwJmhlaT0xMjAwJmZtdD1qcGVnJnFsdD03OSZiZmM9b2ZmJmYyYWU=',
            description: 'Adaptado a cualquier terreno y estilo.',
            acceleration: '8.2s 0-100km/h'
        },
        {
            name: 'Nivus',
            type: 'Sport Coupé',
            image: 'https://media.vw.mediaservice.avp.tech/media/fast/v3_x2TXWhbdRjG__66us02CUnWpCQhSbPlVE5y0uSkTZthlK6CYJn0YnZ-x5Pk3yRdcpKenKR-QkF2IQrDCU7UXQ2x-0DdXS-UDQXHvKjohWzgxW4mKIyhvVDEoae7ep8Xnud9novnvXRHDPctwfNHLu0E_35w37FbCPFKV4ihM2LY7luVzgNCiCUearaNupxa7cp6MD5Y14xBd8psDvq9KT2rF7T7UCvMVrRqdaB7xF5HJIaE2LvhjKu7i3C7-1ara1hGO1OTlX7d-7DUi7Oz1WItN12Uc_lqoVaUM9VsMZdbKcwVZyozs7OVfMGYy_kc9ZYYMlot4akV2p0VIz-9YnVMu1sVrmpDnz6Rz_VMq9cuij27aYTnkG0163VpldtWudHNkTE41CP8AxGNyBPE3MQWiN0gniL-DfFbJMZIrqK8hvIRymXUMOpjqEuom6hXSL2MdpOMm4yKOIZrEs8qnjW83-PbwH-Y0E2iDaKfohZIv4T2ByKOeBTRJ3Ce4H6CIcIq4c-Iv0NiksQ8KZPUV6T3kF4lvYPWZ3Q_oxO4v8PtnH2OsR0CxwmeIrhNeJXIONEPiZ0kZhEPob6BehJ1i9RlUrdJ50m_QPoLXI7dBJHDeG_j_QWfRmCEwAcELhKcIfgkQZPg-4TuEvqHWIXYryTWSPxJ8lmSZ0leILlF8hqpn0l_THqTtAN-R2zieQvfMP6r-P9i7E0Cp4ifI_E2iWv4N4h2iV5nHMbDhM4T2iYySeRpIveIrqMcRJlGVdEE2ghaHu0MI_8y-jWj93Dtw_UMrm3cP5Lp4gnjeRfPaTx38Vp4z-L9HB_4HsE3j-80vm_xO6Y_4b-O_z8O_EbsChOLJG6QnCf5CUoGdZH0HTKLBPzE3iNxEG0K95d4X-TA6wRWCPSIeJxiXZTmoOmUqS1Nu7R8vLywsKyXj3RaNWW9WbMbpVxRzyoN2aw37FKxkFWMVrdhlGyrL5Wq0ZaWUZpfXtIfL8-X9XI2m1MM0_kUu9kxe6WndkVKz5bSapp1w6y3ZCk3o7Q7Ndmy5KDZc1ilo0s5pd7qVIyWZayfkK_25FpfmlVZ0pW2tI2aYRsDad2n6v4hx-t_4fDLkbIDAAA.webp?width=864',
            description: 'La fusión perfecta de SUV y diseño deportivo.',
            acceleration: '9.0s 0-100km/h'
        }
    ];

    activeModel = 0;

    next() {
        this.activeModel = (this.activeModel + 1) % this.models.length;
    }

    prev() {
        this.activeModel = (this.activeModel - 1 + this.models.length) % this.models.length;
    }
}
