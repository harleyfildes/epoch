'use strict';

(function () {
    const TAG = '[EPOCH]';

    function log(message) {
        console.log(`${TAG} ${message}`);
    }

    log('================================');
    log('EPOCH STARTED!');
    log('================================');

    try {
        if (typeof Process === 'undefined') {
            log('ERROR: Frida is unavailable.');
            return;
        }

        log('Frida detected!');
        log('Process: ' + Process.name);
        log('Architecture: ' + Process.arch);

        if (typeof Il2Cpp === 'undefined') {
            log('ERROR: IL2CPP bridge unavailable.');
            return;
        }

        log('IL2CPP bridge detected!');

        Il2Cpp.perform(() => {
            try {
                log('Connected to IL2CPP.');

                const assembly =
                    Il2Cpp.domain.assembly('Assembly-CSharp');

                if (!assembly) {
                    log('ERROR: Assembly-CSharp not found.');
                    return;
                }

                log('Game assembly found!');

                const rig =
                    assembly.image.class('VRRig');

                log(rig
                    ? 'VRRig class found!'
                    : 'VRRig class not found.');

                log('Diagnostic complete!');
            } catch (error) {
                log('IL2CPP ERROR: ' + error);
            }
        });

    } catch (error) {
        log('STARTUP ERROR: ' + error);
    }
})();
