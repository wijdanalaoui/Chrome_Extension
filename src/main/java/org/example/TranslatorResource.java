package org.example;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import jakarta.annotation.security.RolesAllowed;
@Path("translate")
public class TranslatorResource {
    private static final String API_KEY = "AIzaSyAl98Ache-U_n05AXdruli8UYswNZHTQ-U";
    private static final String GEMINI_URL =
            "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash-lite:generateContent?key=" + API_KEY;

    @POST
    @RolesAllowed("user")
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response translate(@FormParam("text") String sourceText) {
        if (sourceText == null || sourceText.trim().isEmpty()) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\":\"Text parameter is missing\"}")
                    .build();
        }

        try {
            String translatedText = callGeminiLLM(sourceText);
            return Response.ok("{\"translation\":\"" + escapeJson(translatedText) + "\"}")
                    .build();
        } catch (Exception e) {
            return Response.serverError()
                    .entity("{\"error\":\"Translation failed: " + escapeJson(e.getMessage()) + "\"}")
                    .build();
        }
    }

    private String callGeminiLLM(String input) throws Exception {
        String prompt = "Translate the following English text to Moroccan Darija using latin alphabet. "
                + "Provide only the translation, no explanations: " + input;

        String jsonBody = "{"
                + "\"contents\":[{"
                + "\"parts\":[{"
                + "\"text\":\"" + escapeJson(prompt) + "\""
                + "}]"
                + "}]"
                + "}";

        HttpClient client = HttpClient.newHttpClient();
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(GEMINI_URL))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(jsonBody))
                .build();

        HttpResponse<String> response =
                client.send(request, HttpResponse.BodyHandlers.ofString());

        if (response.statusCode() != 200) {
            throw new RuntimeException("Gemini API error: " + response.body());
        }

        String body = response.body();

        java.util.regex.Pattern pattern =
                java.util.regex.Pattern.compile("\"text\"\\s*:\\s*\"(.*?)\"");
        java.util.regex.Matcher matcher = pattern.matcher(body);

        if (matcher.find()) {
            return matcher.group(1)
                    .replace("\\n", "\n")
                    .replace("\\\"", "\"")
                    .replace("\\\\", "\\");
        }

        throw new RuntimeException("Could not extract translation from Gemini response");
    }

    private String escapeJson(String text) {
        return text
                .replace("\\", "\\\\")
                .replace("\"", "\\\"")
                .replace("\n", "\\n")
                .replace("\r", "\\r");
    }
}
