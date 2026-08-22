#include <iostream>
using namespace std;

class Node {
public:
    int data;
    Node* next;
  Node(int val){
    data=val;
    next=NULL;

}

};

class list {
    Node*head;
    Node*tail;
    public:
    list(){
        head=NULL;
        tail=NULL;  
    }
    void push_front(int val){
        Node* newnode = new Node(val);
        if(head==NULL){
            head=tail=newnode;

        }else{
            newnode->next=head;
            head= newnode;
        }
    }

    void push_back(int val){
        Node* newnode = new Node(val);
        if(head == NULL){
            head = tail = newnode;
        }else{
            tail->next = newnode;
            tail = newnode;
        }
    }

    void printlinklist(){
        Node* temp = head;
        while(temp != NULL){
            cout << temp->data << ",";
            temp = temp->next;
        }
        cout << "NULL" << endl;
    }

};
int main(){
    list ll;
    ll.push_front(5);
    ll.push_front(4);
    ll.push_front(3);
    ll.printlinklist();
    ll.push_back(6);
    ll.push_back(7);
    ll.printlinklist();
   
    return 0;

}