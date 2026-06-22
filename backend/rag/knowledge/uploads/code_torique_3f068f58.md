---
source: upload:imran.elazri@cy-tech.fr
title: code_torique
---

## Page 1

Modèle du Code Torique et Correction d’Erreurs
Topologiques
Cours de Calcul Quantique – Plan de Travail
21 mai 2026
1
Cadre Général et Problématique
Dans le cadre du calcul quantique réaliste, un système de qubits physiques subit des
interactions indésirables avec son environnement, provoquant des phénomènes de déco-
hérence. Si l’on considère un canal de bruit où chaque qubit a une probabilité p ≪1 de
subir une erreur, un état initial sain à n qubits évolue inévitablement vers un état bruité :
|0000000⟩
Bruit
−−−→|0000010⟩
(1)
Le but du code torique est de s’affranchir de ces perturbations locales en encodant l’infor-
mation logique de manière non-locale (topologique) sur un réseau 2D de qubits physiques
périodiques.
2
Définitions et Propriétés des Opérateurs
On considère un réseau de taille k × k dessiné sur un tore (conditions aux limites
périodiques). Les qubits physiques sont situés sur les arêtes (edges) du réseau. L’espace
de Hilbert global est N = C2n où n = 2k2 est le nombre total de qubits physiques.
Définition 2.1 (Opérateur Étoile / Vertex). Pour chaque sommet (vertex) v du réseau,
on définit l’opérateur local Av agissant sur les quatre arêtes adjacentes à v par :
Av =
Y
e∈v
Xe
(2)
où Xe est l’opérateur de Pauli σx appliqué au qubit de l’arête e.
Définition 2.2 (Opérateur Plaquette). Pour chaque face carrée (plaquette) p du réseau,
on définit l’opérateur local Bp agissant sur les quatre arêtes formant le contour de p par :
Bp =
Y
e∈p
Ze
(3)
où Ze est l’opérateur de Pauli σz appliqué au qubit de l’arête e.
Théorème 2.1 (Relations de Commutation). Tous les opérateurs étoiles et plaquettes
commutent deux à deux sur l’ensemble du réseau :
∀v, v′,
[Av, Av′] = 0
(4)
∀p, p′,
[Bp, Bp′] = 0
(5)
∀v, p,
[Av, Bp] = 0
(6)
1

## Page 2

Démonstration. Les relations (4) et (5) sont triviales car les opérateurs de Pauli de même
type commutent toujours entre eux ([Xi, Xj] = 0 et [Zi, Zj] = 0).
Pour la relation (6), analysons l’intersection géométrique d’un sommet v et d’une plaquette
p :
— Si v et p ne partagent aucune arête, les opérateurs agissent sur des qubits différents
et commutent naturellement.
— Si v et p sont adjacents, ils partagent exactement deux arêtes. Lors du produit
AvBp, l’anticommutation de X et Z (XZ = −ZX) se produit deux fois (une fois
pour chaque arête partagée). On obtient (−1)2 = 1. Les opérateurs commutent
donc dans tous les cas.
3
Construction de l’Hamiltonien et Codiagonalisation
Définition 3.1 (Hamiltonien du Code Torique). Soient J1, J2 > 0 deux constantes de cou-
plage positives. L’Hamiltonien du système est défini par la somme de tous les opérateurs
locaux stabilisateurs :
H = −J1
X
v∈V
Av −J2
X
p∈P
Bp
(7)
Théorème 3.1 (Codiagonalisation). Puisque tous les termes de H commutent entre eux
(∀v, p : [Av, H] = 0 et [Bp, H] = 0), il existe une base de vecteurs propres communs à H
et à tous les opérateurs {Av, Bp}.
Théorème 3.2 (Espace Fondamental et Dégénérescence). L’espace fondamental (ground
state) de H est l’espace propre associé aux valeurs propres maximales de chaque opérateur
local, soit +1 pour tous les Av et Bp. Cet espace fondamental présente une dégénéres-
cence de 4, ce qui signifie qu’il est de dimension 4.
Preuve de la dégénérescence. Le système possède n = 2k2 qubits physiques, donc l’espace
de Hilbert global N est de dimension 22k2.
Le nombre de sommets est |V | = k2 et le nombre de plaquettes est |P| = k2, ce qui donne
2k2 contraintes. Cependant, ces contraintes ne sont pas toutes indépendantes car :
Y
v∈V
Av = I
et
Y
p∈P
Bp = I
(8)
En effet, chaque arête étant partagée par exactement deux sommets et deux plaquettes,
chaque opérateur Xe et Ze apparait au carré (égal à l’Identité) dans le produit total.
Il y a donc exactement m = (k2 −1) + (k2 −1) = 2k2 −2 générateurs de stabilisateurs
indépendants. Chaque mesure de stabilisateur indépendant divise la dimension de l’espace
par 2. La dimension de l’espace fondamental L est donc :
dim(L) =
22k2
22k2−2 = 22 = 4
(9)
Un espace de dimension 4 permet d’encoder exactement 2 qubits logiques (dim = 22).
2

## Page 3

4
Robustesse du Modèle et Correction d’Erreurs
La résistance aux erreurs s’explique par la nature topologique du code. Une erreur
physique locale (par exemple un bit-flip X sur une arête) anticommute avec les deux
opérateurs plaquettes Bp qui l’entourent :
BpEerreur|ψ⟩= −EerreurBp|ψ⟩= −|ψ⟩
(10)
La valeur propre mesurée passe de +1 à −1, créant des excitations locales appelées paires
d’anyons.
Tant que les erreurs forment des chaînes ouvertes, les anyons restent localisés aux
extrémités de la chaîne (le syndrome) et peuvent être détectés puis corrigés par un algo-
rithme de matching (qui annihile les particules). L’information logique n’est corrompue
que si les erreurs s’accumulent jusqu’à former une boucle non contractile faisant le
tour complet du tore, ce qui nécessite un nombre d’erreurs d’ordre minimal égal à la taille
k du réseau (distance du code).
3