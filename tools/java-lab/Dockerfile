FROM eclipse-temurin:21-jdk-alpine

WORKDIR /opt/lesson-java
COPY JavaLessonRunner.java .
RUN javac --add-modules jdk.jdi -d /opt/lesson-java JavaLessonRunner.java

USER 65534:65534
ENTRYPOINT ["timeout", "-s", "KILL", "14", "java", "--add-modules", "jdk.jdi", "-XX:ActiveProcessorCount=1", "-Xmx144m", "-cp", "/opt/lesson-java", "JavaLessonRunner"]
