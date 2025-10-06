#version 330 core

in vec4 vCol;
in vec2 TexCoord;

out vec4 colour;

uniform vec3 lightColour;     
uniform sampler2D texture2D;  

void main()
{
    float ambientStrength = 0.3f;            
    vec3 ambient = ambientStrength * lightColour;

    vec4 tex = texture(texture2D, TexCoord);
    colour = tex * vec4(ambient, 1.0);
}
