const buildPhasesData = [
    {
        name: 'clean',
        cardId: 'card-clean',
        indicator: 'Clean Completed',
        duration: 1800,
        logs: [
            "[INFO] --- maven-clean-plugin:3.2.0:clean (default-clean) @ maven-sim-app ---",
            "[INFO] Deleting C:\\Users\\sujit\\MAVEN\\target",
            "[INFO] Cleaned target directory successfully."
        ]
    },
    {
        name: 'validate',
        cardId: 'card-validate',
        indicator: 'Validate Completed',
        duration: 1200,
        logs: [
            "[INFO] --- maven-enforcer-plugin:3.0.0:enforce (enforce-maven) @ maven-sim-app ---",
            "[INFO] Validating JDK version and Maven installation...",
            "[INFO] JDK Version: 17.0.8, Maven Version: 3.9.5 - OK"
        ]
    },
    {
        name: 'compile',
        cardId: 'card-compile',
        indicator: 'Compile Completed',
        duration: 2200,
        logs: [
            "[INFO] --- maven-resources-plugin:3.3.1:resources (default-resources) @ maven-sim-app ---",
            "[INFO] Copying 2 resources to target\\classes",
            "[INFO] --- maven-compiler-plugin:3.11.0:compile (default-compile) @ maven-sim-app ---",
            "[INFO] Changes detected - recompiling the module!",
            "[INFO] Compiling 8 source files to C:\\Users\\sujit\\MAVEN\\target\\classes"
        ]
    },
    {
        name: 'test',
        cardId: 'card-test',
        indicator: 'Test Passed',
        duration: 2500,
        logs: [
            "[INFO] --- maven-resources-plugin:3.3.1:testResources (default-testResources) @ maven-sim-app ---",
            "[INFO] Copying 1 resource to target\\test-classes",
            "[INFO] --- maven-surefire-plugin:3.1.2:test (default-test) @ maven-sim-app ---",
            "[INFO] Running com.example.AppTest",
            "Tests run: 5, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.125 s -- in com.example.AppTest",
            "[INFO] All unit tests completed successfully."
        ]
    },
    {
        name: 'package',
        cardId: 'card-package',
        indicator: 'Package Created',
        duration: 2000,
        logs: [
            "[INFO] --- maven-jar-plugin:3.3.0:jar (default-jar) @ maven-sim-app ---",
            "[INFO] Building jar: C:\\Users\\sujit\\MAVEN\\target\\maven-sim-app-1.0.0.jar",
            "[INFO] Archive created successfully with 15 classes."
        ]
    },
    {
        name: 'verify',
        cardId: 'card-verify',
        indicator: 'Verify Completed',
        duration: 1500,
        logs: [
            "[INFO] --- maven-failsafe-plugin:3.1.2:integration-test (default) @ maven-sim-app ---",
            "[INFO] Running Integration Tests...",
            "IT Tests run: 2, Failures: 0, Errors: 0, Skipped: 0",
            "[INFO] Packaged artifact verification completed."
        ]
    },
    {
        name: 'install',
        cardId: 'card-install',
        indicator: 'Installed Successfully',
        duration: 1500,
        logs: [
            "[INFO] --- maven-install-plugin:3.1.1:install (default-install) @ maven-sim-app ---",
            "[INFO] Installing C:\\Users\\sujit\\MAVEN\\target\\maven-sim-app-1.0.0.jar to C:\\Users\\sujit\\.m2\\repository\\com\\example\\maven-sim-app\\1.0.0\\maven-sim-app-1.0.0.jar",
            "[INFO] Installing C:\\Users\\sujit\\MAVEN\\pom.xml to C:\\Users\\sujit\\.m2\\repository\\com\\example\\maven-sim-app\\1.0.0\\maven-sim-app-1.0.0.pom"
        ]
    },
    {
        name: 'deploy',
        cardId: 'card-deploy',
        indicator: 'Deployment Successful',
        duration: 2000,
        logs: [
            "[INFO] --- maven-deploy-plugin:3.1.1:deploy (default-deploy) @ maven-sim-app ---",
            "Uploading to remote-repo: https://nexus.example.com/repository/maven-releases/com/example/maven-sim-app/1.0.0/maven-sim-app-1.0.0.jar",
            "Uploaded to remote-repo: https://nexus.example.com/repository/maven-releases/com/example/maven-sim-app/1.0.0/maven-sim-app-1.0.0.jar (45 KB at 120 KB/sec)",
            "Uploading to remote-repo: https://nexus.example.com/repository/maven-releases/com/example/maven-sim-app/1.0.0/maven-sim-app-1.0.0.pom",
            "Uploaded to remote-repo: https://nexus.example.com/repository/maven-releases/com/example/maven-sim-app/1.0.0/maven-sim-app-1.0.0.pom (3 KB at 12 KB/sec)"
        ]
    }
];

module.exports = function handler(req, res) {
    if (req.method === 'GET') {
        return res.status(200).json({
            success: true,
            phases: buildPhasesData
        });
    } else {
        res.setHeader('Allow', ['GET']);
        return res.status(452).end(`Method ${req.method} Not Allowed`);
    }
};
