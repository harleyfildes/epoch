
'use strict';

(function () {
    const TAG = '[EPOCH]';
    const LOGGER_HOST = '127.0.0.1';
    const LOGGER_PORT = 8765;

    let loggerSocket = null;
    let loggerWriter = null;

    function sendToLogger(message) {
        if (typeof Java === 'undefined' || !Java.available) {
            return;
        }

        Java.perform(function () {
            try {
                const Socket = Java.use('java.net.Socket');
                const Address = Java.use('java.net.InetSocketAddress');
                const Writer = Java.use('java.io.OutputStreamWriter');

                if (loggerSocket === null || !loggerSocket.isConnected()) {
                    loggerSocket = Socket.$new();

                    const address = Address.$new(
                        LOGGER_HOST,
                        LOGGER_PORT
                    );

                    loggerSocket.connect(address, 1000);

                    loggerWriter = Writer.$new(
                        loggerSocket.getOutputStream(),
                        'UTF-8'
                    );
                }

                loggerWriter.write(message + '\n');
                loggerWriter.flush();

            } catch (error) {
                try {
                    if (loggerSocket !== null) {
                        loggerSocket.close();
                    }
                } catch (_) {}

                loggerSocket = null;
                loggerWriter = null;
            }
        });
    }

    function log(message) {
        const fullMessage = TAG + ' ' + message;

        console.log(fullMessage);
        sendToLogger(fullMessage);
    }

    log('================================');
    log('EPOCH STARTED!');
    log('Logger connection enabled.');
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
