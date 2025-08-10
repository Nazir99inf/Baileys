const requiredNodeVersion = 20;

const currentVersion = process.versions.node.split('.')[0];
if (parseInt(currentVersion) < requiredNodeVersion) {
    console.error(
        `Anda Harus Menggunakan Versi Nodejs ${requiredNodeVersion} Atau Selebih nya.` +
        `Kamu Sedang Menggunakan Versi ${process.versions.node}!.`
    );
    process.exit(1);
}
