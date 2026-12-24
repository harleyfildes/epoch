
'use strict';

(function () {
    const TAG = '[EPOCH]';
    const VERSION = '1.0';

    function log(message) {
        console.log(`${TAG} ${message}`);
    }

    log('================================');
    log('EPOCH Mod Checker v' + VERSION);
    log('Starting Frida script...');
    log('================================');

    // Check Frida environment
    if (typeof Process === 'undefined') {
        log('ERROR: Frida environment not detected.');
        return;
    }

    log('Frida detected!');
    log('Process: ' + Process.name);
    log('Architecture: ' + Process.arch);

    // Check IL2CPP bridge
    if (typeof Il2Cpp === 'undefined') {
        log('IL2CPP bridge not detected.');
        log('Make sure frida-il2cpp-bridge is loaded.');
        return;
    }

    log('IL2CPP bridge detected!');

    // Inspect Gorilla Tag assembly
    Il2Cpp.perform(() => {
        try {
            log('Connected to IL2CPP.');

            const assembly =
                Il2Cpp.domain.assembly('Assembly-CSharp');

            if (!assembly) {
                log('ERROR: Game assembly not found.');
                return;
            }

            log('Game assembly found!');

            const rigClass =
                assembly.image.class('VRRig');

            if (!rigClass) {
                log('VRRig class not found.');
                return;
            }

            log('VRRig class found!');
            log('EPOCH compatibility check complete.');
            log('Status: Basic checks passed.');
        } catch (error) {
            log('Checker error: ' + error);
        }
    });
})();
